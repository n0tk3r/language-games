/* Case Detective: the verb forms of chapters 33 to 40 for the stage (words.js knows the plain ones): deponents, the passive of
   every tense, the subjunctive, "possum", "eō", "fīō" and their like.
     Acts.forms(lemma, word)   every way the word can be read: { t: time (pr im fu pf pp fp), p: person 1 to 6, pass, imp, inf,
                               sub: pr (sim), im (essem), pf (fuerim), pp (fuissem) }
     Acts.form(lemma, word, more, tag)   the one that fits; tag: what the chapter says about the word ("subjunctive") */
(function (root) {
"use strict";
var A = root.Acts; if (!A || !A.form) { return; }
var VERB = A.Lex.VERB, plain = A.form, KEEP = {};
function split(s) { return s.split(" "); }
function low(s) { return String(s || "").toLowerCase().replace(/[.,!?;:“”"]/g, ""); }
var ACT = split("m s t mus tis nt"), PAS = split("r ris tur mur minī ntur"),
  SUM = { pr: split("sum es est sumus estis sunt"), im: split("eram erās erat erāmus erātis erant"), fu: split("erō eris erit erimus eritis erunt"),
    spr: split("sim sīs sit sīmus sītis sint"), sim: split("essem essēs esset essēmus essētis essent") },
  PF = split("ī istī it imus istis ērunt"), PP = split("eram erās erat erāmus erātis erant"), FP = split("erō eris erit erimus eritis erint"),
  SPF = split("erim erīs erit erīmus erītis erint"), SPP = split("issem issēs isset issēmus issētis issent");
/* a long vowel before the endings of the persons: short before -m, -t, -nt and -r, -ntur */
function six(stem, v, pass) {
  var long = { a: "ā", e: "ē", i: "ī" }[v];
  return (pass ? PAS : ACT).map(function (e, i) { return stem + (/^(m|t|nt|r|ntur)$/.test(e) ? v : long) + e; });
}
/* conjugations 1 to 5 (5: capiō) */
var P1 = ["", "ō ās at āmus ātis ant", "eō ēs et ēmus ētis ent", "ō is it imus itis unt", "iō īs it īmus ītis iunt", "iō is it imus itis iunt"],
  P2 = ["", "or āris ātur āmur āminī antur", "eor ēris ētur ēmur ēminī entur", "or eris itur imur iminī untur", "ior īris ītur īmur īminī iuntur",
    "ior eris itur imur iminī iuntur"],
  TH = ["", "ā", "ē", "ē", "iē", "iē"], INF = ["", "āre", "ēre", "ere", "īre", "ere"], INP = ["", "ārī", "ērī", "ī", "īrī", "ī"],
  IM = ["", "ā āte", "ē ēte", "e ite", "ī īte", "e ite"], IMP = ["", "āre āminī", "ēre ēminī", "ere iminī", "īre īminī", "ere iminī"],
  F1 = split("bō bis bit bimus bitis bunt"), F2 = split("bor beris bitur bimur biminī buntur");
/* the present stem of the irregular ones: [present, imperfect, future, subjunctive present, subjunctive imperfect, infinitive, imperatives] */
function pos(l) { return l.map(function (x) { return (x.charAt(0) === "s" ? "pos" : "pot") + x; }); }
var ODD = {
  sum: [SUM.pr, SUM.im, SUM.fu, SUM.spr, SUM.sim, "esse", ["es", "este"]],
  possum: [pos(SUM.pr), pos(SUM.im), pos(SUM.fu), pos(SUM.spr), six("poss", "e"), "posse", []],
  "volō": [split("volō vīs vult volumus vultis volunt"), six("volēb", "a"), split("volam volēs volet volēmus volētis volent"), six("vel", "i"), six("vell", "e"), "velle", []],
  "nōlō": [split("nōlō nōn_vīs nōn_vult nōlumus nōn_vultis nōlunt"), six("nōlēb", "a"), split("nōlam nōlēs nōlet nōlēmus nōlētis nōlent"), six("nōl", "i"), six("nōll", "e"),
    "nōlle", ["nōlī", "nōlīte"]],
  "mālō": [split("mālō māvīs māvult mālumus māvultis mālunt"), six("mālēb", "a"), split("mālam mālēs mālet mālēmus mālētis mālent"), six("māl", "i"), six("māll", "e"),
    "mālle", []],
  "fīō": [split("fīō fīs fit fīmus fītis fīunt"), six("fīēb", "a"), split("fīam fīēs fīet fīēmus fīētis fīent"), six("fī", "a"), six("fier", "e"), "fierī", ["fī", "fīte"]],
  "eō": [split("eō īs it īmus ītis eunt"), six("īb", "a"), split("ībō ībis ībit ībimus ībitis ībunt"), six("e", "a"), six("īr", "e"), "īre", ["ī", "īte"]]
};
function put(T, w, f) { (T[w] = T[w] || []).push(f); }
function row(T, l, f) {
  l.forEach(function (w, i) { var o = { p: i + 1 }, k; for (k in f) { o[k] = f[k]; } put(T, w, o); });
}
function table(lem, v) {
  var T = {}, c = v.c, s = v.s, f = v.f, o, pre = "";
  o = ODD[lem];
  if (!o && /eō$/.test(lem) && v.c === 6) { pre = lem.slice(0, -2); o = ODD["eō"].map(function (l) { return Array.isArray(l) ? l.map(function (x) { return pre + x; }) : pre + l; }); }
  if (o) {
    row(T, o[0], { t: "pr" }); row(T, o[1], { t: "im" }); row(T, o[2], { t: "fu" }); row(T, o[3], { t: "pr", sub: "pr" }); row(T, o[4], { t: "im", sub: "im" });
    put(T, o[5], { t: "pr", p: 0, inf: true });
    if (o[6].length) { put(T, o[6][0], { t: "pr", p: 2, imp: true }); put(T, o[6][1], { t: "pr", p: 5, imp: true }); }
    if (/eō$/.test(lem)) {
      /* "iī, īstī, iit, ierat, abīsset" */
      row(T, split("iī īstī iit iimus īstis iērunt").map(function (x) { return pre + x; }), { t: "pf" });
      row(T, PP.map(function (x) { return pre + "i" + x; }), { t: "pp" }); row(T, FP.map(function (x) { return pre + "i" + x; }), { t: "fp" });
      row(T, SPF.map(function (x) { return pre + "i" + x; }), { t: "pf", sub: "pf" }); row(T, six(pre + "īss", "e"), { t: "pp", sub: "pp" });
      put(T, pre + "īsse", { t: "pf", p: 0, inf: true });
      put(T, pre + "euntem", { t: "pr", p: 0, part: true });
      return T;
    }
  } else if (c >= 1 && c <= 5) {
    var dep = v.dep, i = c > 3 ? "i" : "", th = s + TH[c], inf = lem === "dō" ? "dare" : s + INF[c], e = c === 1 ? "e" : "a",
      cj = c === 1 ? s : c === 2 ? s + "e" : s + i, stem = inf.slice(0, -1);
    [0, 1].forEach(function (z) {
      var q = { pass: !!z && !dep };
      if (dep && !z) { return; }
      function n(o) { var r = {}, k; for (k in o) { r[k] = o[k]; } if (q.pass) { r.pass = true; } return r; }
      row(T, split((z ? P2 : P1)[c]).map(function (x) { return s + x; }), n({ t: "pr" }));
      row(T, six(th + "b", "a", z), n({ t: "im" }));
      row(T, c < 3 ? (z ? F2 : F1).map(function (x) { return th + x; }) : z ? split("ar ēris ētur ēmur ēminī entur").map(function (x) { return s + i + x; }) :
        split("am ēs et ēmus ētis ent").map(function (x) { return s + i + x; }), n({ t: "fu" }));
      row(T, six(cj, e, z), n({ t: "pr", sub: "pr" }));
      row(T, six(stem, "e", z), n({ t: "im", sub: "im" }));
      put(T, z ? s + INP[c] : inf, n({ t: "pr", p: 0, inf: true }));
      row(T, [], {});
      split((z ? IMP : IM)[c]).forEach(function (x, j) { put(T, s + x, n({ t: "pr", p: j ? 5 : 2, imp: true })); });
    });
    put(T, s + ["", "ant", "ent", "ent", "ient", "ient"][c] + "em", { t: "pr", p: 0, part: true });
  }
  if (f && f !== "-") {
    row(T, PF.map(function (x) { return f + x; }), { t: "pf" }); row(T, PP.map(function (x) { return f + x; }), { t: "pp" }); row(T, FP.map(function (x) { return f + x; }), { t: "fp" });
    row(T, SPF.map(function (x) { return f + x; }), { t: "pf", sub: "pf" }); row(T, six(f + "iss", "e"), { t: "pp", sub: "pp" });
    put(T, f + "isse", { t: "pf", p: 0, inf: true });
  }
  return T;
}
/* "profectus est", "vocātus essem", "gāvīsus esset" */
function two(v, a, b) {
  var k, i, r = [], half = { pr: { t: "pf" }, im: { t: "pp" }, fu: { t: "fp" }, spr: { t: "pf", sub: "pf" }, sim: { t: "pp", sub: "pp" } };
  if (!v.q || v.q === "-" || a.indexOf(v.q) !== 0 || !/^(us|a|um|ī|ae|am|ōs|ās)$/.test(a.slice(v.q.length))) { return r; }
  for (k in half) {
    i = SUM[k].indexOf(b);
    if (i >= 0) { r.push({ t: half[k].t, p: i + 1, pass: !v.dep && !v.semi, sub: half[k].sub }); }
  }
  return r;
}
A.forms = function (lem, text) {
  var v = VERB[lem], f = low(text), m;
  if (!v) { return []; }
  if ((m = /^(\S+) (\S+)$/.exec(f))) { m = SUM.pr.concat(SUM.im, SUM.fu, SUM.spr, SUM.sim).indexOf(m[1]) >= 0 ? [f, m[2], m[1]] : m; return two(v, m[1], m[2]); }
  if (!KEEP[lem]) {
    KEEP[lem] = table(lem, v);
    if (/^(dīcō|dūcō|faciō)$/.test(lem)) { put(KEEP[lem], { "dīcō": "dīc", "dūcō": "dūc", "faciō": "fac" }[lem], { t: "pr", p: 2, imp: true }); }
  }
  return KEEP[lem].hasOwnProperty(f) ? KEEP[lem][f] : [];
};
A.form = function (lem, text, more, tag) {
  var r, want = String(tag || ""), sub = /subjunctive/.test(want), q;
  /* "bibimus": we drink, we drank */
  if (/@now/.test(want)) { r = A.forms(lem, text).filter(function (x) { return !x.part && !x.sub && !x.imp && !x.inf && x.t === "pr"; })[0]; if (r) { return { t: "pr", p: r.p, pass: !!r.pass }; } }
  if (!sub && !(VERB[lem] && (VERB[lem].dep || VERB[lem].semi)) && !/imperative|infinitive/.test(want)) { r = plain(lem, text, more); if (r) { return r; } }
  r = A.forms(lem, text).filter(function (x) { return !x.part && !!x.sub === sub; });
  q = r.filter(function (x) { return !!x.imp === /imperative/.test(want) && !!x.inf === /infinitive/.test(want); });
  r = (q.length ? q : r.filter(function (x) { return !x.inf || /infinitive/.test(want); }))[0];
  return r ? { t: r.t, p: r.p, pass: !!r.pass, imp: !!r.imp, sub: r.sub, inf: r.inf } : sub ? null : plain(lem, text, more);
};
})(typeof window === "undefined" ? {} : window);
