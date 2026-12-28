/* Case Detective: which words of a sentence belong together (the lines on the parchment).
   links(words) reads the words of a question as the chapter files write them (r the job, tag, of, rel, pv, abs, stmt,
   cl) and returns { l: [[from, to, kind], …], box: [[word, …], …] }. kind: "" from a verb to its subject, object or
   any other word it needs; "adj" from a word to one that describes it; "of" from a thing to its owner, or to the noun
   that tells what kind it is (puer parvō nāsō); "abs" inside an
   ablative absolute; "cl" from a verb to a clause or an infinitive that hangs on it. A sentence the rule cannot read
   with certainty is written out in FIX, by its Latin. */
(function (root) {
"use strict";
var FIX = {
  "spēs inquit pater nōs iuvat": { l: [[1, 2, ""], [4, 0, ""], [4, 3, ""], [1, 4, "cl"]] },
  "tantam fidem habet quantam ego": { l: [[2, 1, ""], [1, 0, "adj"], [1, 3, "adj"]] },
  "rēx multārum rērum auctor est": { l: [[4, 0, ""], [4, 3, ""], [3, 2, "of"], [2, 1, "adj"]] },
  "dīvitiae virum beātum nōn faciunt": { l: [[4, 0, ""], [4, 1, ""], [4, 2, ""]] }
};
function arr(x) { return Array.isArray(x) ? x : []; }
function low(s) { return String(s || "").toLowerCase(); }
var FINITE = { subjunctive: 1, imperative: 1, passive: 1, present: 1, imperfect: 1, future: 1, perfect: 1, pluperfect: 1 };
var PREPS = "ā ab abs in cum ad dē ē ex sine sub ultrā per post prō trāns prae ante inter propter contrā circum apud intrā extrā super suprā praeter ergā".split(" ");
var INTR = "veniō currō errō labōrō rīdeō vīvō cēnō stō gaudeō valeō fugiō nāvigō taceō surgō maneō (re)maneō remaneō discēdō cadō cēdō iaceō ambulō pernoctō".split(" ");
var DEP = /^(arbitror|cōnor|ēgredior|experior|fateor|fruor|fungor|hortor|loquor|mīror|mōlior|morior|nāscor|patior|peregrīnor|potior|proficīscor|queror|rūsticor|sequor|ūtor|vēscor)$/;
var OPEN = "utrum ut nē sī nisi dum quoniam quod quia postquam ubi quandō cūr quārē unde num utrum quot quamquam etsi etsī cum quōmodo dummodo antequam priusquam dōnec".split(" ");
function key(words) { return arr(words).map(function (w) { return low(w.w); }).join(" ").replace(/[.,!?;:“”‘’"]/g, ""); }
function links(words) {
  var W = arr(words), n = W.length, i, j, k, L = [], B = [], used = {}, pend = [];
  var fx = Object.prototype.hasOwnProperty.call(FIX, key(W)) ? FIX[key(W)] : null;
  if (fx) { return { l: fx.l || fx, box: fx.box || [], fixed: true }; }
  var w = W.map(function (x) { return low(x.w).replace(/[.,!?;:]/g, ""); }), tag = W.map(function (x) { return String(x.tag || ""); }),
    f = W.map(function (x) { return String(x.f || ""); });
  var lem = W.map(function (x) { return low(x.lemma).split(" / ")[0]; });
  function R(q) { return W[q] ? W[q].r || "" : ""; }
  function put(a, b, kind) {
    if (a >= 0 && b >= 0 && a !== b && !used[a + ">" + b] && !used[b + ">" + a]) { used[a + ">" + b] = 1; L.push([a, b, kind || ""]); return true; }
    return false;
  }
  function bad(why) { pend.push(why); }
  var isPrep = function (q) {
      return q >= 0 && q < n && (f[q] === "preposition" || (!R(q) && !f[q] && PREPS.indexOf(lem[q]) >= 0 && (lem[q] !== "cum" || q + 1 < n && obl(q + 1))));
    };
  function obl(q) { return /^(abl|means|accomp|manner|time|agent|from|sep|where|abs)$/.test(R(q)) || /^abl/.test(f[q]); }
  /* ---- the verbs */
  var inf = W.map(function (x, q) {
      return R(q) === "verb" && (/infinitive/.test(tag[q]) || /infinitive/.test(f[q]) ||
        (!f[q] && !tag[q] && /(āre|ēre|ere|īre|esse|posse|isse|ārī|ērī|īrī|ferre)$/.test(w[q]) && !FINITE[tag[q]]));
    });
  /* the supines (audītum after a verb of going, dictū beside an adjective): no finite verb, their lines are drawn by themselves */
  var sup = W.map(function (x, q) { return R(q) === "verb" && (/supine/.test(tag[q]) || /supine/.test(f[q])); });
  var part = W.map(function (x, q) { return R(q) === "verb" && Number.isInteger(x.pv) && x.of === undefined; });     /* the participle of a two-word verb */
  var help = W.map(function (x, q) { return R(q) === "verb" && Number.isInteger(x.of) && x.of >= 0 && x.of < n && R(x.of) === "verb"; });
  var head = function (q) { return help[q] ? W[q].of : q; };
  var verbs = [], fin = [];
  for (i = 0; i < n; i++) { if (R(i) === "verb" && !help[i] && !sup[i]) { verbs.push(i); if (!inf[i]) { fin.push(i); } } }
  /* a participle without pv, beside a form of sum (laudātus est, tagged as a verb both) */
  for (i = 0; i < n; i++) {
    if (R(i) === "verb" && lem[i] === "sum" && !help[i]) {
      for (j = i - 2; j <= i + 2; j++) {
        if (j >= 0 && j < n && j !== i && R(j) === "verb" && !inf[j] && !part[j] && lem[j] !== "sum" && /(us|a|um|ī|ae|ōs|ās)$/.test(w[j]) &&
              /participle|perfect|passive|pluperfect|future/.test(tag[j] + tag[i]) && !W[i].cl === !W[j].cl) {
          help[i] = true;
          W = W.slice();
          W[i] = Object.assign({}, W[i], { of: j });
          verbs = verbs.filter(function (q) { return q !== i; });
          fin = fin.filter(function (q) { return q !== i; });
          break;
        }
      }
    }
  }
  /* ---- the clauses: seg[i] is the clause of word i */
  var seg = [], s = 0, nseg = 1, main = 0, info = [{}];
  for (i = 0; i < n; i++) { seg[i] = 0; }
  var last = 0, cuts = [];
  for (i = 0; i < n; i++) { cuts[i] = last; if (/,|;|:/.test(String(W[i].after || "")) && i < n - 1) { last++; } }
  function own(ws, inf_) { nseg++; info.push(inf_); ws.forEach(function (q) { seg[q] = nseg - 1; }); }
  /* a relative clause */
  var rel = [];
  for (i = 0; i < n; i++) { if (W[i].rel !== undefined) { rel.push(i); } }
  if (rel.length) {
    own(rel, { rel: W[rel[0]].rel });
  } else {
    for (i = 0; i < n; i++) {
      var pb = /^points back to (.+)$/.exec(tag[i]),
        bare = !R(i) && lem[i] === "quam" && !f[i] && i > 0 && /^(nom|acc)$/.test(R(i - 1)) && R(i + 1) === "verb" && fin.length > 1 && !comp(i - 1);
      if (!pb && !bare) { continue; }
      if (bare) { W = W.slice(); W[i] = Object.assign({}, W[i], { r: "acc" }); }
      var a = bare ? i - 1 : find(pb[1], i), st = isPrep(i - 1) ? i - 1 : i, e = -1;
      for (j = i + 1; j < n; j++) {
        if (fin.indexOf(head(j)) >= 0 && R(j) === "verb") { e = j; while (e + 1 < n && help[e + 1] && head(e + 1) === head(j)) { e++; } break; }
      }
      if (cuts[i] !== cuts[n - 1] || cuts[i] !== cuts[0]) {
        for (j = i; j < n && cuts[j] === cuts[i]; j++) { if (j > e && fin.some(function (q) { return q < i && cuts[q] !== cuts[i] || q > j; })) { e = j; } }
      }
      if (e < 0) { bad("rel without verb"); e = n - 1; }
      var ws = [];
      for (j = st; j <= e; j++) { ws.push(j); }
      own(ws, { rel: a });
    }
  }
  /* a direct question opens no clause of its own when a clause hangs on it: Num timēs nē cadat? Cūr timēs nē cadat? */
  function asks(q) {
    var a = fin.filter(function (y) { return y > q; });
    if (q > 0 || a.length < 2 || !/^(num|cūr|quārē|ubi|unde|quandō)$/.test(lem[q]) || /subjunctive/.test(tag[a[0]] + f[a[0]])) { return false; }
    for (var z = a[0] + 1; z < a[1]; z++) { if (/^(nē|ut)$/.test(lem[z]) && !R(z)) { return true; } }
    return false;
  }
  /* a clause opened by a conjunction or a question word */
  var cl = [];
  for (i = 0; i < n; i++) { if (W[i].cl === true) { cl.push(i); } }
  if (cl.length) {
    own(cl, { sub: cl[0] });
  } else if (fin.length > 1) {
    for (i = 0; i < n; i++) {
      if (seg[i] === 0 && lem[i] === "quam" && !R(i) && i > 0 && R(i - 1) === "verb" && !inf[i - 1] && fin.some(function (q) { return q > i; })) {
        var qv = [];
        for (j = i; j < n; j++) { qv.push(j); }
        own(qv, { sub: i });
        break;
      }
      if (seg[i] !== 0 || asks(i)) { continue; }
      var wh = i > 0 && /^(quis|quī\??|quid|uter|quālis|quantus|quot)$/.test(lem[i]) && fin.some(function (q) { return q > i; }) &&
          fin.some(function (q) { return q < i; }) && !/points back/.test(tag[i]);
      if (wh && isPrep(i - 1) && seg[i - 1] === 0 && i > 1) { i--; }
      if (!(wh || (OPEN.indexOf(lem[i].split("...")[0]) >= 0 && !isPrep(i) && (!R(i) || lem[i] === "quid")))) { continue; }
      var one = -1, z = i, cm = false;
      for (j = i; j < n && seg[j] === 0; j++) {
        z = j;
        if (R(j) === "verb" && !inf[j]) { one = j; }
        if (/,|;|:/.test(String(W[j].after || "")) && j < n - 1) { cm = true; break; }
        if (one >= 0 && !cm && i === 0 && fin.filter(function (q) { return q > one && !help[q]; }).length && !hasCommaAfter(one)) { break; }
      }
      var v2 = [];
      for (j = i; j <= z; j++) { if (seg[j] === 0) { v2.push(j); } }
      if (!v2.some(function (q) { return R(q) === "verb" && !inf[q]; })) { continue; }
      own(v2, { sub: i });
    }
  }
  function hasCommaAfter(q) { for (var y = q; y < n; y++) { if (/,|;/.test(String(W[y].after || ""))) { return true; } } return false; }
  /* halves of a sentence, each with its own verb (comma, semicolon, et, sed) */
  (function () {
    var m0 = [];
    for (var y = 0; y < n; y++) { if (seg[y] === 0) { m0.push(y); } }
    var f0 = m0.filter(function (q) { return fin.indexOf(q) >= 0; });
    if (f0.length < 2) { return; }
    var parts = [[]], lastv = false;
    m0.forEach(function (q, x) {
      var p = parts[parts.length - 1], newHalf = false;
      if (x > 0) {
        var pr = m0[x - 1];
        if (/,|;|:|!|\?|\./.test(String(W[pr].after || ""))) {
          newHalf = p.some(function (y) { return fin.indexOf(y) >= 0; }) && m0.slice(x).some(function (y) { return fin.indexOf(y) >= 0; });
        }
        if (/^(et|sed|atque|ac|neque|nec|aut|at)$/.test(lem[q].replace(/\.\.\..*/, "")) && p.some(function (y) { return fin.indexOf(y) >= 0; }) &&
              m0.slice(x).some(function (y) { return fin.indexOf(y) >= 0; })) {
          newHalf = true;
        }
      }
      if (newHalf) { parts.push([]); p = parts[parts.length - 1]; }
      p.push(q);
    });
    parts.slice(1).forEach(function (p) { own(p, { half: true }); });
  }());
  function find(t, near) {
    var q, b = -1, c = low(t).replace(/[.,!?;:]/g, "");
    for (q = 0; q < n; q++) { if (q !== near && w[q] === c && (b < 0 || Math.abs(q - near) < Math.abs(b - near))) { b = q; } }
    /* (a word that asks with -ne: Librumne meum habēs?) */
    for (q = 0; b < 0 && q < n; q++) { if (q !== near && w[q] === c + "ne") { b = q; } }
    return b;
  }
  /* ---- who describes whom, who owns what */
  var hd = [];     /* the word a describing word belongs to */
  for (i = 0; i < n; i++) {
    hd[i] = -1;
    var m = /^(describes|renames|says what|describe) (.+?)( (is|are|was|were|am|will be))?$/.exec(tag[i]), o = W[i].of;
    if (Number.isInteger(o) && o >= 0 && o < n && !help[i]) {
      hd[i] = o;
    } else if (m && m[1] !== "says what") {
      hd[i] = find(m[2], i);
      if (hd[i] < 0 && !/^(they|I|we|you|it|he|she)$/.test(m[2])) { bad("no head for " + W[i].w + ": " + tag[i]); }
    }
  }
  function kase(q) { return f[q] ? f[q].slice(0, 8) : R(q); }
  for (i = 0; i < n; i++) {
    if (hd[i] >= 0 || R(i) === "verb" || !R(i)) { continue; }
    if (/participle/.test(f[i]) && W[i].abs === undefined) {
      for (j = i - 1; j >= 0 && hd[i] < 0; j--) { if (kase(j) === kase(i) && hd[j] < 0) { hd[i] = j; } }
      continue;
    }
    if (lem[i] === "ipse" && !tag[i]) {
      [i - 1, i + 1].forEach(function (q) { if (hd[i] < 0 && q >= 0 && q < n && kase(q) === kase(i) && hd[q] < 0) { hd[i] = q; } });
      continue;
    }
    if (lem[i] === "prīmā lūce" && i + 1 < n && lem[i + 1] === lem[i]) { hd[i] = i + 1; continue; }
    /* a noun between commas right after a noun of the same case: another name for it */
    if (f[i] && /^(nom|acc|dat|abl)/.test(f[i]) && !/comparative|superlative/.test(f[i]) && cuts[i] > 0 &&
          !fin.some(function (q) { return cuts[q] === cuts[i]; }) && cuts[i] < cuts[n - 1]) {
      for (j = i - 1; j >= 0 && hd[i] < 0; j--) { if (cuts[j] === cuts[i] - 1 && kase(j) === kase(i) && hd[j] < 0) { hd[i] = j; } }
    }
  }
  /* a describing word that is a participle (its headword is a verb) */
  function ptc(q) {
    return q >= 0 && q < n && R(q) !== "verb" && (hd[q] >= 0 || R(q) === "nom" && DEP.test(lem[q])) && (/participle/.test(f[q]) || /(ō|or)$/.test(lem[q]) && !/(or)$/.test(lem[q]) ||
      DEP.test(lem[q]));
  }
  /* (the perfect participle of a deponent is active too: stēllam secūtī, having followed the star) */
  function active(q) {
    return /(ns|ntem|ntēs|ntis|ntī|nte|ntium|ntibus|ntia)$/.test(w[q]) || /(ūrus|ūra|ūrum|ūrī|ūrae|ūrō|ūram|ūrōs|ūrās|ūrīs|ūrōrum|ūrārum)$/.test(w[q]) ||
      DEP.test(lem[q]) && !/nd(us|a|um|ī|ae|ō|am|ōs|ās|īs|ōrum|ārum)$/.test(w[q]);
  }
  /* a gerund (a noun made of a verb), and a noun with a gerundive beside it */
  function ger(q) { return q >= 0 && q < n && R(q) !== "verb" && (/^gerund( |$)/.test(tag[q]) || /\. gerund$/.test(f[q])); }
  function gdv(q) { return hd.some(function (h, y) { return h === q && R(y) !== "verb" && /nd(us|a|um|ī|ae|ō|am|ōs|ās|īs|ōrum|ārum)$/.test(w[y]) && /(ō|or)$/.test(lem[y]); }); }
  /* the gerund an accusative stands right before, with its own describing words: its object */
  function gerOf(q) { var y = q + 1; while (y < n && hd[y] === q) { y++; } return ger(y) ? y : -1; }
  function clauseVerbs(q, all) { return verbs.filter(function (v) { return seg[v] === seg[q] && (all || !inf[v]); }); }
  function nearest(list, q) { var b = -1; list.forEach(function (v) { if (b < 0 || Math.abs(v - q) < Math.abs(b - q)) { b = v; } }); return b; }
  /* the finite verb of the clause of word q */
  function finOf(q) { var c = clauseVerbs(q); return c.length ? (c.length > 1 ? nearest(c, q) : c[0]) : -1; }
  function infOf(q) { var c = verbs.filter(function (v) { return seg[v] === seg[q] && inf[v]; }); return c.length ? nearest(c, q) : -1; }
  /* ablative absolutes */
  var inAbs = {};
  for (i = 0; i < n; i++) {
    if (R(i) === "abs" && hd[i] < 0 || Number.isInteger(W[i].abs) && hd[i] < 0) {
      var mates = [];
      for (j = 0; j < n; j++) { if (j !== i && hd[j] === i && (R(j) === "abs" || W[j].abs !== undefined)) { mates.push(j); } }
      if (!mates.length && Number.isInteger(W[i].abs) && hd[W[i].abs] === -1) { mates.push(W[i].abs); hd[W[i].abs] = i; }
      if (mates.length) {
        var bx = [i].concat(mates);
        mates.forEach(function (q) { put(i, q, "abs"); inAbs[q] = 1; });
        for (j = 0; j < n; j++) {
          if (bx.indexOf(j) < 0 && j > Math.min.apply(null, bx) && j < Math.max.apply(null, bx)) {
            bx.push(j);
            if (/^(acc|dat|agent|means)$/.test(R(j)) && hd[j] < 0 && ptc(mates[0])) { if (isPrep(j - 1)) { put(j, j - 1, "adj"); } put(mates[0], j); }
          }
        }
        inAbs[i] = 1;
        bx.forEach(function (q) { inAbs[q] = 1; });
        B.push(bx.sort(function (x, y) { return x - y; }));
      } else {
        bad("abs alone");
      }
    }
  }
  for (i = 0; i < n; i++) {
    if (hd[i] >= 0 && !(R(i) === "abs" && inAbs[i]) && R(i) !== "gen" && R(i) !== "whole") {
      if (R(i) === "pred" && R(hd[i]) !== "pred") { continue; }
      put(hd[i], i, "adj");
    }
  }
  /* the adjective that takes a dative (or a genitive): like, dear to, … */
  function like(q) {
    var y, b = -1;
    for (y = 0; y < n; y++) {
      if (/^(similis|dissimilis|cārus|grātus|pār|fīnitimus|idōneus|ūtilis|īrātus|dignus|plēnus|contentus)$/.test(lem[y]) && R(y) !== "verb" && seg[y] === seg[q] &&
            (b < 0 || Math.abs(y - q) < Math.abs(b - q))) {
        b = y;
      }
    }
    return b;
  }
  /* cupidus or plēnus and its genitive, the nearest one of its clause */
  var eager = {};
  for (i = 0; i < n; i++) {
    if (!/^(cupidus|plēnus)$/.test(lem[i])) { continue; }
    k = -1;
    for (j = 0; j < n; j++) { if (R(j) === "gen" && hd[j] < 0 && seg[j] === seg[i] && (k < 0 || Math.abs(j - i) < Math.abs(k - i))) { k = j; } }
    if (k >= 0) { eager[k] = i; }
  }
  /* a noun that tells what kind, in the genitive or the ablative (fēmina magnae sapientiae, puer parvō nāsō): it belongs to the
     nearest noun on its left, past est and its own describing words; else to the first on its right; else to the verb */
  var told = {};
  function kindOf(q) {
    var y, ok = function (o) {
      return R(o) && R(o) !== "verb" && !/^tells what kind/.test(tag[o]) && seg[o] === seg[q] &&
        (hd[o] < 0 || R(o) === "app" || R(hd[o]) === R(o) && cuts[hd[o]] !== cuts[o] && !ptc(o));
    };
    for (y = q - 1; y >= 0; y--) { if (ok(y)) { return y; } }
    for (y = q + 1; y < n; y++) { if (ok(y)) { return y; } }
    return -1;
  }
  /* owners: a genitive that describes nothing belongs to the nearest thing beside it */
  for (i = 0; i < n; i++) {
    if (/^tells what kind/.test(tag[i]) && hd[i] < 0 && kindOf(i) >= 0) { put(kindOf(i), i, "of"); told[i] = 1; continue; }
    if (R(i) !== "gen" && R(i) !== "whole") { continue; }
    if (hd[i] >= 0) {
      put(hd[i], i, R(hd[i]) === R(i) && (/describes/.test(tag[i]) || f[i] && f[i].slice(0, 8) === f[hd[i]].slice(0, 8)) ? "adj" : "of");
      continue;
    }
    var mine = -1, c2 = [], sim = like(i), few = -1;
    if (sim >= 0 && /similis/.test(tag[i])) { put(sim, i); continue; }
    if (eager[i] !== undefined) { put(eager[i], i); continue; }
    var cz = i + 1;
    while (cz < n && hd[cz] === i) { cz++; }
    if (cz < n && lem[cz] === "causa" && /^(abl|means)$/.test(R(cz))) { put(cz, i, "of"); continue; }
    [i - 1, i + 1].forEach(function (q) { if (q >= 0 && q < n && !R(q) && /^(satis|nihil|quid|nimis|parum|tantum)$/.test(lem[q])) { few = q; } });
    if (i > 1 && lem[i - 1] === "quam") {
      var cm2 = -1;
      for (j = i - 2; j >= 0; j--) { if (comp(j)) { cm2 = j; break; } }
      if (cm2 >= 0) { put(i, i - 1, "adj"); put(cm2, i, "of"); continue; }
    }
    if (few >= 0) { put(few, i, "of"); if (finOf(i) >= 0) { put(finOf(i), few); } continue; }
    var genM = R(i) === "whole" && i > 0 && lem[i - 1] === "mīlia";
    if (genM) { put(i - 1, i, "of"); continue; }
    for (j = 0; j < n; j++) {
      if (j !== i && R(j) && R(j) !== "verb" && R(j) !== "gen" && R(j) !== "voc" && seg[j] === seg[i] &&
            (hd[j] < 0 || R(j) === "app" || R(hd[j]) === R(j) && cuts[hd[j]] !== cuts[j] && !ptc(j))) {
        c2.push(j);
      }
    }
    if (!c2.length && n < 4) { for (j = 0; j < n; j++) { if (j !== i && !R(j) && !isPrep(j) && !f[j]) { c2.push(j); } } }
    /* the thing it stands right after, between the same commas; else the one right before it */
    var same = c2.filter(function (q) { return cuts[q] === cuts[i]; });
    if (same.length) { c2 = same; }
    /* past its own describing words, the word on its left; else the one on its right; else the nearest */
    var l1 = i - 1, r1 = i + 1;
    while (l1 >= 0 && c2.indexOf(l1) < 0 && (hd[l1] >= 0 && R(l1) !== "verb")) { l1--; }
    while (r1 < n && (hd[r1] === i || hd[r1] >= 0 && c2.indexOf(r1) < 0 && R(r1) !== "verb" && !isPrep(r1))) { r1++; }
    if (c2.indexOf(l1) >= 0) { mine = l1; if (c2.indexOf(r1) >= 0) { bad("two neighbors of gen " + W[i].w); } }
    else if (c2.indexOf(r1) >= 0) { mine = r1; }
    else if (c2.length) { mine = nearest(c2, i); bad("gen far " + W[i].w); }
    if (mine >= 0) { put(mine, i, "of"); } else if (finOf(i) >= 0) { put(finOf(i), i); bad("gen to verb " + W[i].w); }
  }
  /* chapter 1 has no cases yet: nihil, mē, quid are what the verb acts on */
  for (i = 0; i < n; i++) {
    if (!R(i) && (/^(nihil|mē|tē|quid|ego|tū)$/.test(lem[i]) || lem[i] === "grātiās agere") && finOf(i) >= 0 && !used[finOf(i) + ">" + i] &&
          lem[finOf(i)] !== "sum") {
      put(finOf(i), i);
    }
  }
  for (i = 0; i < n - 1; i++) {
    if (/^(quot|tot|totidem)$/.test(lem[i]) && !R(i)) {
      for (j = i + 1; j < n && !(R(j) && R(j) !== "verb" && hd[j] < 0); j++) { /* the noun */ }
      if (j < n) { put(j, i, "adj"); }
    }
  }
  /* ---- the words round a verb */
  for (i = 0; i < n; i++) {
    var r = R(i), v = finOf(i), nf = infOf(i), st0 = W[i].stmt;
    if (!r || r === "verb" || r === "gen" || r === "whole" || r === "voc" || inAbs[i] || told[i]) { continue; }
    if (hd[i] >= 0 && r === "nom" && v >= 0 && lem[v] === "videor" && R(hd[i]) === "nom" && !ptc(i) && Math.abs(i - v) === 1) {
      L = L.filter(function (l) { return l[1] !== i; });
      put(v, i);
      continue;
    }
    if (hd[i] >= 0 && r !== "pred" && r !== "app") { continue; }
    if (r === "app") { if (hd[i] < 0) { bad("app"); } continue; }
    if (r === "pred" && hd[i] >= 0 && R(hd[i]) === "pred") { continue; }
    /* its preposition */
    var p = i - 1;
    while (p >= 0 && (hd[p] === i || (R(p) === "gen") || hd[p] >= 0 && R(hd[p]) === "gen")) { p--; }
    var pre = isPrep(p) ? p : (isPrep(i - 1) ? i - 1 : -1);
    if (pre < 0 && hd.indexOf(i) === i - 2 && isPrep(i - 1)) { pre = i - 1; }
    if (pre >= 0) {
      put(i, pre, "adj");
      /* everyone except, nothing but: praeter and its word belong to the word they take away from */
      if (lem[pre] === "praeter") {
        var less = -1;
        for (j = 0; j < n; j++) {
          if (/^(omnis|omnēs|omnia|nēmō|nihil|nūllus|cēterī|quis|quid|ūllus|tōtus)$/.test(lem[j]) && seg[j] === seg[i] && hd[j] !== i && (less < 0 || Math.abs(j - i) < Math.abs(less - i))) { less = j; }
        }
        if (less >= 0) { put(hd[less] >= 0 ? hd[less] : less, i, "adj"); continue; }
      }
      if (pre > 0 && /^(ex|ē|dē)$/.test(w[pre]) &&
            /^(ūnus|duo|trēs|quattuor|quīnque|sex|septem|octō|novem|decem|multī|nēmō|quis|aliquis|pars)$/.test(lem[pre - 1]) && R(pre - 1) !== "verb") {
        put(pre - 1, i, "of");
        continue;
      }
      if (pre > 0 && !ger(i) && !gdv(i) && R(pre - 1) === "nom" && hd[pre - 1] < 0 && v > i && (lem[v] === "sum" && /^(ad|dē|in)$/.test(lem[pre]) && W.some(function (x, q) {
            return q > i && (R(q) === "pred" || R(q) === "nom" && hd[q] === pre - 1);
          }) || w[pre] === "dē" && /^(carmen|liber|fābula|cōnsilium|verbum|litterae|epistula|nōmen)$/.test(lem[pre - 1]))) {
        put(pre - 1, i, "adj");
        continue;
      }
    }
    /* useful for reading, good for sailing, quick at answering: the word in -nd- belongs to the adjective */
    if (pre >= 0 && v >= 0 && lem[v] === "sum" && (ger(i) || gdv(i))) {
      var fit = -1;
      for (j = 0; j < n; j++) { if (/^(ūtilis|idōneus|bonus|celer|facilis|difficilis|parātus|necesse)$/.test(lem[j]) && seg[j] === seg[i] && (R(j) === "pred" || R(j) === "nom" || !R(j))) { fit = j; } }
      if (fit >= 0) { put(fit, i); continue; }
    }
    /* the object of a gerund (but in Mōrem dandī habent the gerund belongs to the noun) */
    if (r === "acc" && pre < 0 && gerOf(i) >= 0 && !used[i + ">" + gerOf(i)]) { put(gerOf(i), i); continue; }
    /* the word that asks for this case stands in its tag (goes with cārus) */
    var gw = pre < 0 ? /^goes with (.+)$/.exec(tag[i]) : null, gq = -1;
    if (gw) { for (j = 0; j < n; j++) { if (j !== i && lem[j] === low(gw[1]) && (gq < 0 || Math.abs(j - i) < Math.abs(gq - i))) { gq = j; } } }
    if (gq >= 0) { put(head(gq), i); continue; }
    /* vae mihi, woe to me: the dative belongs to the cry */
    if (r === "dat" && i > 0 && lem[i - 1] === "vae") { put(i - 1, i); continue; }
    /* the object of a supine stands right before it, with its own describing words */
    if (r === "acc" && pre < 0 && supOf(i) >= 0) { put(supOf(i), i); continue; }
    /* the person who may: the dative belongs to licet, not to the infinitive next to it (Vōbīs exīre licet) */
    if (r === "dat" && pre < 0 && v >= 0 && (lem[v] === "licet" || lem[v] === "sum" && lem.indexOf("necesse") >= 0)) { put(v, i); continue; }
    /* a preposition's words between a noun and its active participle: dē stēllīs loquentem */
    if (pre >= 0 && i + 1 < n && ptc(i + 1) && active(i + 1) && hd[i + 1] < pre) { put(i + 1, i); continue; }
    var to = -1, qm = i - 1;
    while (qm > 0 && hd[qm] === i) { qm--; }
    /* the other side of a comparison: quam and its word */
    if (qm >= 0 && lem[qm] === "quam" && (/after quam/.test(tag[i]) || f[qm] === "conjunction") && seg[qm] === seg[i]) {
      var cw = -1; for (j = qm - 1; j >= 0; j--) { if (comp(j)) { cw = j; break; } }
      if (cw < 0) { for (j = i + 1; j < n; j++) { if (comp(j)) { cw = j; break; } } }
      put(i, qm, "adj");
      /* (mālō has its comparison in itself: Pācem mālumus quam bellum) */
      if (cw >= 0) { put(cw, i); } else if (v >= 0 && lem[v] === "mālō") { put(v, i); } else { bad("quam without comparative"); }
      continue;
    }
    if (r === "dat" && pre < 0 && v >= 0 && lem[v] === "sum") {
      for (j = 0; j < n && lem[j] !== "amīcus"; j++) { /* friendly to */ }
      if (j < n && j !== i && (R(j) === "pred" || hd[j] >= 0 && R(j) === "nom")) { put(j, i); continue; }
    }
    if (r === "dat" && pre < 0 && like(i) >= 0 && (v < 0 || lem[v] === "sum" || lem[v] === "videor" || /with/.test(tag[i]))) { put(like(i), i); continue; }
    if (r === "abl" && pre < 0 && v >= 0 && lem[v] === "sum") {
      var cp = -1;
      for (j = 0; j < n; j++) { if (/comparative/.test(f[j]) && f[i] || !f[j] && /^(nom|pred)$/.test(R(j)) && comp(j) && w[j] !== lem[j] && !/(ius|ior)$/.test(lem[j])) { cp = j; } }
      if (cp >= 0) { put(cp, i); continue; }
    }
    if (/^(abl|sep|means)$/.test(r) && pre < 0) {
      var dg = -1;
      for (j = 0; j < n; j++) { if (/^(dignus|indignus|contentus|plēnus)$/.test(lem[j]) && seg[j] === seg[i]) { dg = j; } }
      if (dg >= 0) { put(dg, i); continue; }
    }
    /* a participle with its words between commas (Nāvis, ad īnsulam versa, nāvigat) */
    if (v >= 0 && cuts[i] !== cuts[v] && r !== "nom" && r !== "pred") {
      var pc = -1;
      for (j = 0; j < n; j++) { if (ptc(j) && cuts[j] === cuts[i] && hd[j] !== i) { pc = j; } }
      if (pc >= 0) { put(pc, i); continue; }
    }
    /* an object beside a verb that takes none belongs to the active participle of the clause: Mātrem puer secūtūrus surgit */
    if (r === "acc" && pre < 0 && v >= 0 && nf < 0 && INTR.indexOf(lem[v]) >= 0) {
      var ap = [];
      for (j = 0; j < n; j++) { if (ptc(j) && active(j) && hd[j] !== i && seg[j] === seg[i]) { ap.push(j); } }
      if (ap.length === 1) { put(ap[0], i); continue; }
    }
    /* what a participle takes: the word right before an active one (aquam petēns), the agent of a passive one */
    var pt = -1;
    for (j = i + 1; j <= i + 2 && j < n; j++) {
      if (ptc(j) && hd[j] !== i && (j === i + 1 || hd[i + 1] === i || !R(i + 1) && !isPrep(i + 1))) { pt = j; break; }
      if (R(j) && hd[j] !== i) { break; }
    }
    if (pt >= 0 && v >= 0) {
      if (r === "acc" && pre < 0 && active(pt)) {
        var oth = 0;
        for (j = 0; j < n; j++) { if (j !== i && R(j) === "acc" && hd[j] < 0 && seg[j] === seg[i] && !isPrep(j - 1)) { oth++; } }
        if (oth || lem[v] === "sum" || INTR.indexOf(lem[v]) >= 0) { put(pt, i); continue; }
        if (cuts[i] === cuts[pt] && cuts[i] !== cuts[v] || lem[v] !== "sum" && R(hd[pt]) !== "nom" && Math.abs(v - i) > 1 && !/acc/.test(R(hd[pt]))) {
          put(pt, i);
          continue;
        }
        bad("object of participle? " + W[i].w);
      }
      if (r === "agent" && !active(pt) && !/passive/.test(tag[v] + f[v]) && lem[v] !== "sum") { put(pt, i); continue; }
      if (r === "agent" && lem[v] !== "sum") { bad("agent of " + W[pt].w + "?"); }
    }
    if (r === "asubj" || (Number.isInteger(st0) && r === "acc" && inf[head(st0)] !== undefined && R(st0) === "verb" && W[st0].stmt !== undefined)) {
      to = Number.isInteger(st0) ? head(st0) : infAfter(i);
      if (to < 0) { bad("asubj"); }
    } else if (r === "nom") {
      to = v;
    } else if (r === "pred") {
      to = nf >= 0 && lem[nf] === "sum" ? nf : v;
    } else if (r === "agent" && nf >= 0 && !/(rī|ī)$/.test(w[nf])) {
      to = v;
    } else if (r === "acc" && pre < 0) {
      to = nf >= 0 ? accHome(i, v, nf) : v;
      if (to === nf && nf >= 0 && lem[nf] === "sum") { for (j = 0; j < n; j++) { if (ptc(j) && active(j) && /^(acc)/.test(R(j)) && hd[j] !== i) { to = j; } } }     /* (its own noun is the subject of esse) */
    } else if (r === "compar") {
      to = compHome(i);
    } else {
      to = nf < 0 || v < 0 ? v : infSide(i, v, nf) ? nf : v;
      if (nf >= 0 && v >= 0 && i < v && i < nf && v < nf) { bad("two verbs for " + W[i].w); }
    }
    if (to < 0 && nf >= 0) { to = nf; }
    if (to < 0) { if (verbs.length || L.length === 0 && n > 2) { if (verbs.length) { bad("no verb for " + W[i].w); } } continue; }
    put(to, i);
  }
  /* necesse without a job of its own (Dormīre necesse est) */
  for (i = 0; i < n; i++) { if (lem[i] === "necesse" && !R(i) && finOf(i) >= 0) { put(finOf(i), i); } }
  /* a word belongs to the infinitive when it stands on the infinitive's side of the main verb, or before both with the
     infinitive first */
  function infSide(q, v0, n0) { return v0 < n0 ? q > v0 : q < v0; }
  function chief(c) {
    var g = c.filter(function (y) { return /^(possum|dēbeō|audeō|volō|cupiō)$/.test(lem[y]); });
    return g.length === 1 && c.length === 2 ? g[0] : -1;
  }
  function infAfter(q) {
    var c = verbs.filter(function (y) { return inf[y] && seg[y] === seg[q]; });
    return c.length === 1 ? c[0] : (chief(c) >= 0 ? chief(c) : nearest(c, q));
  }
  function compHome(q) {
    for (var y = 1; y < n; y++) { if (q - y >= 0 && comp(q - y)) { return q - y; } if (q + y < n && comp(q + y)) { return q + y; } }
    return finOf(q);
  }
  function comp(q) {
    return /comparative/.test(f[q]) || /(ior|ius|iōrem|iōrēs|iōra|iōre|iōrī|iōris|ōrem)$/.test(w[q]) && R(q) !== "verb" ||
      /^(plūs|plūrēs|magis|melior|maior|minor|peior|minus)$/.test(w[q]);
  }
  function accHome(q, v0, n0) { if (v0 >= 0 && !(v0 < n0 ? q > v0 : q < v0)) { bad("acc of two verbs " + W[q].w); } return n0; }
  function supOf(q) {
    for (var y = q + 1; y < n && (sup[y] || hd[y] === q); y++) { if (sup[y] && /um$/.test(w[y])) { return y; } }
    return -1;
  }
  /* ---- verbs that hang on verbs */
  for (i = 0; i < n; i++) {
    if (sup[i]) {
      var sh = /ū$/.test(w[i]) ? i - 1 : finOf(i);
      if (sh >= 0) { put(sh, i, "cl"); } else { bad("supine alone"); }
      continue;
    }
    if (help[i]) { put(W[i].of, i, "adj"); }
    if (!inf[i] || help[i]) { continue; }
    var g = Number.isInteger(W[i].stmt) && R(W[i].stmt) === "verb" ? head(W[i].stmt) : finOf(i),
      ci = verbs.filter(function (y) { return inf[y] && seg[y] === seg[i]; }), ch = chief(ci);
    if (ch >= 0 && ch !== i) { g = ch; }
    if (g >= 0) { put(g, i, "cl"); } else { bad("inf alone"); }
  }
  /* quisquis stands for the subject of both verbs */
  for (i = 0; i < n; i++) {
    if (/^quisquis/.test(lem[i])) {
      fin.forEach(function (q) { if (!help[q] && !L.some(function (l) { return l[0] === q && l[1] !== i && R(l[1]) === "nom"; })) { put(q, i); } });
    }
  }
  /* clauses: a relative clause to its antecedent; a clause of purpose or a question to the verb it hangs on */
  info.forEach(function (I, x) {
    if (I.rel !== undefined && I.rel >= 0) {
      for (var y = 0; y < n; y++) {
        if (seg[y] === x && (/^(quī|quī, quae, quod)\??$/.test(lem[y]) || lem[y] === "quam" && R(y) === "acc" || /points back/.test(tag[y]))) {
          put(I.rel, y, "adj");
          break;
        }
      }
    }
    if (I.sub !== undefined) {
      var mv = fin.filter(function (q) { return seg[q] !== x && !(info[seg[q]].rel !== undefined); }), sv = fin.filter(function (q) { return seg[q] === x; });
      if (mv.length && sv.length) {
        sv.forEach(function (q) { put(nearest(mv, sv[0]), q, "cl"); });
        var bx2 = [];
        for (var y2 = 0; y2 < n; y2++) { if (seg[y2] === x) { bx2.push(y2); } }
        if (bx2[bx2.length - 1] - bx2[0] === bx2.length - 1) { B.push(bx2); }
      }
    }
  });
  return { l: L, box: B, doubt: pend };
}

/* ---------------------------------------------------------------- drawing */
var NS = "http://www.w3.org/2000/svg", ORDER = { nom: 0, asubj: 0, pred: 1, acc: 2, dat: 3 };
/* the sizes of the lines, from roomy to close: t the distance of two tracks, b the room of an arrowhead over a word,
   c the clearance under a label, w the width of a line */
var SIZES = [{ t: 11, b: 18, c: 7, w: 3.4, k: 1.15 }, { t: 9, b: 15, c: 6, w: 3, k: 0.95 }, { t: 7, b: 12, c: 4, w: 2.6, k: 0.82 },
    { t: 5.5, b: 9, c: 2, w: 2.2, k: 0.68 }];
function nel(n, a, p) {
  var e = document.createElementNS(NS, n), k;
  for (k in a) { if (Object.prototype.hasOwnProperty.call(a, k)) { e.setAttribute(k, a[k]); } }
  if (p) { p.appendChild(e); }
  return e;
}
function f1(x) { return (Math.round(x * 10) / 10).toString(); }
var NOW = null;
function clear() {
  if (!NOW) { return; }
  var s = NOW; NOW = null;
  if (s.svg && s.svg.parentNode) { s.svg.parentNode.removeChild(s.svg); }
  s.rows.forEach(function (r) { r.style.marginTop = ""; });
}
/* where the words of the sentence stand inside the parchment: by their places in the layout, for a label that is
   still sliding in and a word that is still dropping in have their place already */
function box(e, sc) {
  var x = 0, y = 0, q = e;
  while (q && q !== sc) { x += q.offsetLeft; y += q.offsetTop; q = q.offsetParent; }
  return { l: x, t: y, w: e.offsetWidth, h: e.offsetHeight, e: x + e.offsetWidth, b: y + e.offsetHeight };
}
function look(sc) {
  var rows = Array.prototype.slice.call(sc.querySelectorAll(".s-row")), U = [], Y = [];
  rows.forEach(function (row, r) {
    var top = Infinity, bot = -Infinity, l = Infinity, rt = -Infinity;
    Array.prototype.slice.call(row.querySelectorAll(".wu")).forEach(function (u) {
      var b = u.querySelector(".w"), lab = u.querySelector(".w-lab"), B = box(b, sc), T = box(u.querySelector(".w-t"), sc),
        A = lab && lab.offsetHeight > 2 ? box(lab, sc) : null, V = box(u, sc);
      var ring = b.classList.contains("t"), yt = ring ? B.t - 1 : T.t + T.h * 0.12, i = +b.getAttribute("data-word"), low = A ? A.b : T.b;
      U[i] = { r: r, x: T.l + T.w / 2, w: T.w, l: V.l, e: V.e, bot: low, wt: B.t, wb: B.b, wl: B.l, we: B.e, tl: T.l, tt: T.t, te: T.e, tb: T.b, at: A ? A.t :
        0, ring: ring, col: getComputedStyle(u).getPropertyValue("--c").trim() };
      top = Math.min(top, yt);
      bot = Math.max(bot, low);
      l = Math.min(l, V.l);
      rt = Math.max(rt, V.e);
    });
    Y[r] = { top: top, bot: bot, l: l, e: rt };
  });
  return { rows: rows, U: U, Y: Y, W: sc.clientWidth, H: sc.clientHeight };
}
/* the ways of the lines: which lane each takes and on which track. A lane is the room above a row of words; a line
   inside a row bows through the lane above it, a line to a neighbor row through the lane between the two. */
function route(M, L) {
  var lanes = M.Y.map(function () { return { seg: [], up: false }; }), ways = [], src = {};
  L.forEach(function (q) { if (q[2] === "" || q[2] === "cl") { src[q[0]] = 1; } });
  L.forEach(function (q, x) {
    var a = M.U[q[0]], b = M.U[q[1]], way = { q: q, a: a, b: b, legs: [] };
    if (!a || !b) { return; }
    var dir = b.x > a.x ? 1 : -1, tie = q[2] === "adj" || q[2] === "of" || q[2] === "abs";
    way.tie = tie;
    way.dir = dir;
    way.x0 = a.x + (tie ? dir * Math.min(Math.max(9, a.w * 0.24), a.w / 2) : 0);
    way.x1 = b.x;
    function leg(lane, xa, xb) {
      var g = { lane: lane, a: xa, b: xb, l: Math.min(xa, xb), e: Math.max(xa, xb), way: way };
      lanes[lane].seg.push(g);
      way.legs.push(g);
    }
    if (a.r === b.r) {
      leg(a.r, way.x0, way.x1);
    } else if (Math.abs(a.r - b.r) === 1) {
      leg(Math.max(a.r, b.r), way.x0, way.x1);
      if (b.r < a.r) { lanes[a.r].up = true; }
    } else {
      /* two rows away: down (or up) through a gap of the row between */
      var mid = (a.r + b.r) / 2, best = null, us = M.U.filter(function (u) { return u && u.r === mid; }).sort(function (p, r) { return p.l - r.l; }),
        gaps = [M.Y[mid].l - 9, M.Y[mid].e + 9], z;
      for (z = 0; z < us.length - 1; z++) { gaps.push((us[z].e + us[z + 1].l) / 2); }
      gaps.forEach(function (g) {
        if (g < 8 || g > M.W - 8) { return; }
        var cost = Math.abs(g - way.x0) + Math.abs(g - way.x1);
        if (best === null || cost < best.c) { best = { x: g, c: cost }; }
      });
      if (!best) { best = { x: us.length > 1 ? (us[0].e + us[1].l) / 2 : M.W - 8 }; }
      way.gap = best.x;
      if (b.r > a.r) {
        leg(a.r + 1, way.x0, best.x);
        leg(b.r, best.x, way.x1);
      } else {
        leg(a.r, way.x0, best.x);
        leg(b.r + 1, best.x, way.x1);
        lanes[b.r + 1].up = true;
      }
    }
    ways.push(way);
  });
  /* the ends of several lines on one word stand side by side, those that come from the left on the left */
  var ends = {};
  ways.forEach(function (w) {
    var lb = w.legs[w.legs.length - 1], side = w.b.r === lb.lane ? "t" : "b", k = w.q[1] + side;
    (ends[k] = ends[k] || []).push({ w: w, from: lb.a });
    if (w.tie) { var la = w.legs[0], sa = w.a.r === la.lane ? "t" : "b"; (ends[w.q[0] + sa] = ends[w.q[0] + sa] || []).push({ w: w, from: la.b, out: true }); }
  });
  Object.keys(ends).forEach(function (k) {
    var e = ends[k], i = parseInt(k, 10), u = M.U[i], hub = src[i] ? 1 : 0, m = e.length + hub, gap;
    if (m < 2) { if (e[0].out) { return; } e[0].x = u.x; return; }
    gap = Math.min(15, Math.max(8, (Math.max(u.w, 34) - 8) / (m - 1)));
    e.sort(function (p, r) { return p.from - r.from; });
    var lf = e.filter(function (p) { return p.from < u.x; }).length, at = 0;
    e.forEach(function (p, z) { var s = hub ? (z < lf ? z - lf : z - lf + 1) : z - (e.length - 1) / 2; p.x = u.x + s * gap; at++; });
    e.forEach(function (p) { var w = p.w; if (p.out) { w.x0 = p.x; w.legs[0].a = p.x; } else { w.x1 = p.x; w.legs[w.legs.length - 1].b = p.x; } });
  });
  lanes.forEach(function (N) {
    N.seg.forEach(function (g) { g.l = Math.min(g.a, g.b); g.e = Math.max(g.a, g.b); });
    N.seg.sort(function (p, r) { return (p.e - p.l) - (r.e - r.l); });
    N.tr = [];
    N.seg.forEach(function (g) {
      var t = 0;
      while (N.tr[t] && N.tr[t].some(function (o) { return g.l < o.e - 1 && g.e > o.l + 1 || g.l < o.e + 5 && g.e > o.l - 5 && !(g.way.q[0] === o.way.q[0] && !g.way.tie && !o.way.tie); })) {
        t++;
      }
      (N.tr[t] = N.tr[t] || []).push(g);
      g.t = t;
    });
  });
  return { lanes: lanes, ways: ways, src: src };
}
function smooth(p, r) {
  /* a line through the points p with round corners */
  var d = "M" + f1(p[0][0]) + "," + f1(p[0][1]), i, a, b, c, l1, l2, q, u, v;
  for (i = 1; i < p.length - 1; i++) {
    a = p[i - 1];
    b = p[i];
    c = p[i + 1];
    l1 = Math.hypot(b[0] - a[0], b[1] - a[1]);
    l2 = Math.hypot(c[0] - b[0], c[1] - b[1]);
    q = Math.min(r, l1 / (i === 1 ? 1 : 2), l2 / (i === p.length - 2 ? 1 : 2));
    if (q < 0.5) { d += "L" + f1(b[0]) + "," + f1(b[1]); continue; }
    u = [b[0] - (b[0] - a[0]) * q / l1, b[1] - (b[1] - a[1]) * q / l1];
    v = [b[0] + (c[0] - b[0]) * q / l2, b[1] + (c[1] - b[1]) * q / l2];
    d += "L" + f1(u[0]) + "," + f1(u[1]) + "Q" + f1(b[0]) + "," + f1(b[1]) + " " + f1(v[0]) + "," + f1(v[1]);
  }
  return d + "L" + f1(p[p.length - 1][0]) + "," + f1(p[p.length - 1][1]);
}
/* the room a lane needs, in the sizes z */
function need(N, r, z) { return N.seg.length ? z.b + (N.tr.length - 1) * z.t + z.w / 2 + (r ? (N.up ? z.b : z.c) : 3) : 0; }
/* show the lines of the sentence on the parchment sc. o: words; over() how much too long the page is; more() closes
   up something else on the page (true if it did); quiet: no movement; when: the seconds each word has its turn */
function show(sc, o) {
  clear();
  var K = links(o.words), i, r;
  if (!sc || !K.l.length || !sc.getClientRects().length) { return null; }
  var M = look(sc);
  if (!M.U.length || !M.U.some(function (u) { return u && u.w > 0; })) { return null; }
  var P = route(M, K.l), base = o.over ? o.over() : 0, z = null, got = false, wrap = sc.parentNode, tag = wrap ? wrap.querySelector(".ev-tag") : null,
    tb = tag && tag.getClientRects().length ? tag.getBoundingClientRect() : null, so = sc.getBoundingClientRect();
  var old = M.rows.map(function (row) { return parseFloat(getComputedStyle(row).marginTop) || 0; });
  NOW = { svg: null, rows: M.rows, sc: sc };
  function room(sz) {
    P.lanes.forEach(function (N, q) {
      var want = need(N, q, sz), have = q ? M.Y[q].top - M.Y[q - 1].bot : M.Y[0].top;
      if (!q && N.seg.length && tb) {
        /* the Evidence tag hangs over the first row's left end: a line under it keeps clear of it */
        var hi = 0; N.seg.forEach(function (g) { if (g.l < tb.right - so.left + 6) { hi = Math.max(hi, g.t + 1); } });
        if (hi) { want = Math.max(want, tb.bottom - so.top + 2 + sz.w / 2 + (hi - 1) * sz.t + sz.b); }
      }
      M.rows[q].style.marginTop = want > have ? f1(old[q] + want - have) + "px" : "";
    });
    return !o.over || o.over() <= base;
  }
  for (i = M.W >= 600 ? 0 : 1; i < SIZES.length && !got; i++) { z = SIZES[i]; got = room(z); }
  /* too little room: the game closes up something else, one step after another, and the lines try again */
  while (!got && o.more && (M.rows.forEach(function (r) { r.style.marginTop = ""; }), o.more())) {
    M = look(sc);
    P = route(M, K.l);
    NOW.rows = M.rows;
    old = M.rows.map(function (row) { return parseFloat(getComputedStyle(row).marginTop) || 0; });
    base = 0;
    for (i = M.W >= 600 ? 0 : 1; i < SIZES.length && !got; i++) { z = SIZES[i]; got = room(z); }
  }
  if (!got) {
    /* (a step that did not help may have laid the rows anew) */
    M = look(sc); NOW.rows = M.rows; old = M.rows.map(function (row) { return parseFloat(getComputedStyle(row).marginTop) || 0; });
    /* no room for the ties of the describing words: the lines of the verbs alone */
    var few = K.l.filter(function (q) { return q[2] === "" || q[2] === "cl" || q[2] === "of"; });
    if (few.length && few.length < K.l.length) { P = route(M, few); got = room(z); }
  }
  if (!got) { clear(); return null; }
  M = Object.assign(look(sc), { rows: M.rows });
  P = route(M, P.ways.map(function (w) { return w.q; }));
  if (paint(sc, M, P, K, z, o) === false) { clear(); return null; }
  NOW.size = SIZES.indexOf(z);
  return NOW;
}
function paint(sc, M, P, K, z, o) {
  var svg = nel("svg", { "class": "ln" + (o.quiet ? " still" : ""), viewBox: "0 0 " + M.W + " " + M.H, width: M.W, height: M.H, "aria-hidden": "true", focusable:
      "false" });
  var W = o.words, at = 0.35, hubs = {}, y = function (lane, t) { return M.Y[lane].top - z.b - t * z.t; };
  K.box.forEach(function (b) {
    /* the words of a clause stand in a frame, one frame a row */
    var rows = {};
    b.forEach(function (i) {
      var u = M.U[i];
      if (u) {
        var q = rows[u.r] = rows[u.r] || { l: Infinity, e: -Infinity, t: u.wt, b: u.wb };
        q.l = Math.min(q.l, u.wl);
        q.e = Math.max(q.e, u.we);
        q.t = Math.min(q.t, u.wt);
        q.b = Math.max(q.b, u.wb);
      }
    });
    Object.keys(rows).forEach(function (k) {
      var q = rows[k];
      nel("rect", { "class": "ln-box", x: f1(q.l - 1), y: f1(q.t + 1), width: f1(q.e - q.l + 2), height: f1(q.b - q.t - 3), rx: 10 }, svg);
    });
  });
  var ways = P.ways.slice().sort(function (p, q) { return rank(p) - rank(q); });
  function rank(w) { var r = (W[w.q[1]] || {}).r, h = w.q[2]; return (h === "" ? 0 : h === "cl" ? 20 : 40) + (ORDER[r] === undefined ? 5 : ORDER[r]); }
  ways.forEach(function (w, n) {
    var q = w.q, a = w.a, b = w.b, first = w.legs[0], last = w.legs[w.legs.length - 1], pts, lane0 = first.lane, y0, y1, up = b.r < last.lane, ya, kind = q[2],
      col = (kind === "adj" && !(W[q[1]] || {}).r ? a.col : b.col) || "#5a5148", when;
    y0 = a.r === lane0 ? M.Y[a.r].top - (w.tie ? 1 : 3) : a.bot + 2;
    var hs = z.k, tip = kind === "adj" || kind === "abs" ? 4.2 * hs : 0;
    y1 = up ? b.bot + (tip ? tip + 1.5 : 9 * hs) : M.Y[b.r].top - (tip ? tip : 8 * hs);
    ya = y(first.lane, first.t);
    pts = [[w.x0, y0], [w.x0, ya]];
    if (w.gap !== undefined) { var yb = y(last.lane, last.t); pts.push([w.gap, ya], [w.gap, yb], [w.x1, yb], [w.x1, y1]); }
    else { pts.push([w.x1, ya], [w.x1, y1]); }
    when = o.when ? Math.max(o.when[q[1]] || 0, o.when[q[0]] || 0) : at;
    at += 0.26;
    var g = nel("g", { "class": "ln-g" + (kind === "abs" || kind === "cl" ? " dash" : ""), style: "--d:" + f1(when * 10) / 10 + "s;color:" + col }, svg);
    var way = { "class": "ln-p", d: smooth(pts, Math.min(11, z.t + 3)), "stroke-width": z.w };
    if (kind !== "abs" && kind !== "cl") { way.pathLength = "1"; }
    nel("path", way, g);
    if (tip) {
      nel("circle", { "class": "ln-h", cx: f1(w.x1), cy: f1(up ? b.bot + tip + 0.5 : M.Y[b.r].top - tip + 1), r: f1(tip) }, g);
    } else {
      nel("path", { "class": "ln-h", d: "M-6,-9L0,0L6,-9Q0,-6.4 -6,-9Z", transform: "translate(" + f1(w.x1) + " " + f1(up ? b.bot + 1 : M.Y[b.r].top) +
        ") scale(" + hs + (up ? " -" + hs : "") + ")" }, g);
    }
    if (!w.tie) { hubs[q[0] + (a.r === lane0 ? "t" : "b")] = [w.x0, a.r === lane0 ? M.Y[a.r].top - 3 : a.bot + 3]; }
  });
  Object.keys(hubs).forEach(function (k) { nel("circle", { "class": "ln-dot", cx: f1(hubs[k][0]), cy: f1(hubs[k][1]), r: f1(4.6 * z.k) }, svg); });
  sc.insertBefore(svg, sc.firstChild);
  /* without its styles (css/lines.css) the layer would push the words away */
  if (getComputedStyle(svg).position !== "absolute") { sc.removeChild(svg); return false; }
  NOW.svg = svg;
  NOW.P = P;
  NOW.M = M;
}
root.Lines = { links: links, show: show, clear: clear, now: function () { return NOW; }, FIX: FIX, key: key };
if (typeof module !== "undefined" && module.exports) { module.exports = root.Lines; }
}(typeof window === "undefined" ? {} : window));
