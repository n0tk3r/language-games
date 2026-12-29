/* The chapter tests, part 1: drawing a paper and marking it. No page here: this file runs in a test without a browser.
   A paper: { chapter, parts: [{ key, name, from, to, points }], items: [item], points }.
   An item: { kind: "choice", part, points, q, opts } a question of the case files, or one made from the word list;
            { kind: "chart", part, points, sheet, tiles } six blanks of one chart, one point each;
            { kind: "tiles", part, points, q, tiles } a sentence to build, two points. */
(function (root) {
  "use strict";
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function shuffle(a, r) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function plain(s) { return String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(); }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  /* the word list's typing as the game writes it; every verb without its "to", so that no card stands out */
  function nice(s) { return String(s || "").replace(/'/g, "’").replace(/\.\.\./g, "…").replace(/^A Greek/, "a Greek").replace(/^he says, they say$/, "he/she says").replace(/^an as \((.+)\)$/, "$1"); }
  function sense(w, s) { s = nice(s); return w.pos === "verb" ? s.replace(/^to /, "") : s; }
  /* the meaning on a card or in a question: a note such as “(+ dat.)” stands after it, not before; “(as a prefix)”
     would say that it is per- or re- */
  function card(w) { return sense(w, w.ask).replace(/\(as a prefix\) | \(an enclitic\)/, "").replace(/^\((?!to\))([^)]+)\) ([^;]+)/, "$2 ($1)").replace(/\(\+(?=\w)/, "(+ "); }

  /* ---------------------------------------------------------------- part 1: the chapter's own words */
  var SMALL = { a: 1, an: 1, the: 1, to: 1, of: 1, be: 1, "in": 1, on: 1, "for": 1, one: 1, s: 1, up: 1, out: 1, with: 1, from: 1, at: 1, and: 1, or: 1, not: 1 };
  function senses(w) { return uniq(plain(w.mean + "; " + w.ask).toLowerCase().replace(/[^a-z\s-]/g, " ").split(/\s+/).filter(function (x) { return x && !own(SMALL, x); })); }
  function same(a, b) {
    if (a === b || a.ask === b.ask || a.hw === b.hw) { return true; }
    if ((a.same || []).indexOf(b.id) >= 0 || (b.same || []).indexOf(a.id) >= 0) { return true; }
    var A = senses(a), B = senses(b);
    if (!A.length || !B.length) { return plain(a.mean).toLowerCase() === plain(b.mean).toLowerCase(); }
    return A.some(function (x) { return B.indexOf(x) >= 0; });
  }
  function near(w, words, n, r) {
    var ok = shuffle(words.filter(function (x) { return !same(w, x); }), r), out = [];
    ok.sort(function (a, b) { return (b.pos === w.pos) - (a.pos === w.pos); });
    ok.forEach(function (x) { if (out.length < n && !out.some(function (y) { return same(x, y); })) { out.push(x); } });
    return out;
  }
  function wordQ(w, dir, words, r) {
    var near3 = near(w, words, 3, r);
    if (near3.length < 3) { return null; }
    var opts = [w].concat(near3).map(function (x) { return dir === "en" ? { k: x.id, label: card(x) } : { k: x.id, label: nice(x.hw), latin: true }; });
    return { id: "w-" + dir + "-" + w.id, type: "choice", from: "words", word: w.id, prompt: dir === "en" ? "What does <i>" + nice(w.hw) + "</i> mean?" : "Which word means “" + card(w) + "”?",
      options: opts, answer: w.id, why: "<i>" + nice(w.lat) + "</i>: “" + sense(w, w.mean) + "”." };
  }
  function genderQ(w) {
    var N = { m: "Masculine", f: "Feminine", n: "Neuter" };
    return { id: "w-g-" + w.id, type: "choice", from: "words", word: w.id, shuffle: false, prompt: "What gender is <i>" + w.hw + "</i>, “" + card(w) + "”?",
      options: ["m", "f", "n"].map(function (k) { return { k: k, label: N[k] }; }), answer: w.g, why: "The word’s entry says it: <i>" + w.lat.replace(/, ([mfn])\.$/, "</i>, <b>$1.</b>") + (/, [mfn]\.$/.test(w.lat) ? "" : "</i>") };
  }
  /* the words that stand in another question of the paper, where a card or a tile may tell their meaning: they come last */
  function stems(w) {
    return uniq(plain(w.lat).toLowerCase().replace(/\([^)]*\)/g, " ").split(/[^a-zāēīōūȳ]+/).filter(function (x) { return x.length > 1 && x !== "indecl" && x !== "pl"; }).map(function (x) {
      var y = x.replace(/(eō|iō|ō|or|us|um|ae|a|is|ēs|er|āre|ēre|ere|īre|ārī|ērī|īrī|ī|e|em|ū|ūs)$/, "");
      return y.length > 2 ? y : x + "$";
    }));
  }
  function latinOf(items) {
    return items.map(function (x) {
      var q = x.q || {}, t = [q.prompt, x.sheet ? x.sheet.word + " " + x.sheet.ask.say : ""].concat((q.words || []).map(function (y) { return y.w; }), (q.options || []).map(function (o) { return o.label; }), x.kind === "tiles" ? x.tiles : []);
      return plain(t.join(" ")).toLowerCase();
    }).join(" ").split(/[^a-zāēīōūȳ]+/);
  }
  function drawWords(P, n, r, seen, met) {
    var words = P.words, pool = fresh(shuffle(words, r), met, function (w) { return [w.id]; }), out = [], used = {};
    pool = fresh(pool, seen, function (w) { return ["w-en-" + w.id, "w-la-" + w.id, "w-g-" + w.id]; });
    /* (“slave (f.)” would say it); the gender of a noun that the last papers did not ask, and only by its dictionary form
       (causā, “for the sake of”, is used like a preposition) */
    var nouns = pool.filter(function (w) { return w.pos === "noun" && /^[mfn]$/.test(w.g || "") && /, [mfn]\.$/.test(w.lat) && w.lat.indexOf(w.hw + ",") === 0 && !/^[A-Z]|\(|woman|\bman\b/.test(w.ask); });
    function old(w) { return ["w-en-", "w-la-", "w-g-"].some(function (x) { return seen.indexOf(x + w.id) >= 0; }); }
    /* two words of one family (culpa, culpō) tell each other's meaning: not both, as long as there are others */
    function kin(w) { var a = stems(w); return words.some(function (x) { return used[x.id] && (same(x, w) || stems(x).some(function (y) { return a.some(function (z) { return y.indexOf(z) === 0 || z.indexOf(y) === 0; }); })); }); }
    function take(q, w) { if (q && !used[w.id]) { used[w.id] = 1; out.push(q); return true; } return false; }
    if (nouns.length >= 3 && !old(nouns[0])) { take(genderQ(nouns[0]), nouns[0]); }
    var la = Math.floor(n * 0.4), i, k;
    for (k = 0; k < 2; k++) {
      for (i = 0; i < pool.length && out.length < n; i++) {
        var dir = la > 0 && !/-/.test(pool[i].hw) ? "la" : "en";   /* (per-, -que: the hyphen alone would tell) */
        if (!used[pool[i].id] && !tellsItself(pool[i]) && (k || !kin(pool[i])) && take(wordQ(pool[i], dir, words, r), pool[i]) && dir === "la") { la--; }
      }
    }
    return shuffle(out, r);
  }
  /* the meaning of a word that English writes in the same way (Cicerō, Asia, labor) asks nothing; its gender may */
  function tellsItself(w) {
    var M = { "ā": "a", "ē": "e", "ī": "i", "ō": "o", "ū": "u", "ȳ": "y" };
    return w.hw.toLowerCase().replace(/[āēīōūȳ]/g, function (x) { return M[x]; }) === plain(w.ask).toLowerCase().split(/[^a-z]/)[0];
  }
  /* what the last papers did not ask comes first */
  function fresh(list, seen, ids) {
    if (!seen || !seen.length) { return list; }
    function old(x) { return ids(x).some(function (id) { return seen.indexOf(id) >= 0; }); }
    return list.filter(function (x) { return !old(x); }).concat(list.filter(old));
  }

  /* ---------------------------------------------------------------- part 2: one chart, six blanks */
  function cell(c) { return { f: c.f, alts: c.alts || [] }; }
  /* the sheets one chart gives: rows of cells with their labels */
  function sheetsOf(chart, cols) {
    var out = [], b = chart.blocks, i, all;
    function wanted(i) { return !cols || cols.indexOf(i) >= 0; }
    function sameRows(x, y) { return x.rows.length === y.rows.length && x.rows.every(function (r, i) { return r.label === y.rows[i].label; }); }
    function person(rows) { return /^1st/.test(rows[0].label); }
    /* singular beside plural: one word, both columns */
    if (b.length === 2 && /^Sing/.test(b[0].label) && /^Plur/.test(b[1].label) && sameRows(b[0], b[1]) && b[0].cols.length === b[1].cols.length && b[0].rows.length >= 4) {
      b[0].cols.forEach(function (c, i) {
        if (!wanted(i)) { return; }
        out.push({ chart: chart.id, title: chart.title, sub: c.w, word: c.entry, gloss: c.gloss, heads: ["Singular", "Plural"], first: true,
          rows: b[0].rows.map(function (rw, k) { return { label: rw.label, name: rw.name.replace(/ (singular|plural)$/, ""), cells: [cell(rw.cells[i]), cell(b[1].rows[k].cells[i])] }; }).filter(function (rw) { return rw.label !== "Voc."; }) });
      });
      return out;
    }
    b.forEach(function (bl) {
      if (!bl.rows.length) { return; }
      /* a verb's six persons: one column, every person blank, as the class's quiz on esse has them */
      if (person(bl.rows) && bl.rows.length === 6) {
        bl.cols.forEach(function (c, i) {
          if (!wanted(i)) { return; }
          out.push({ chart: chart.id, title: chart.title, sub: bl.label, word: c.entry, col: c.w, gloss: c.gloss, heads: [c.w], persons: true, rows: bl.rows.map(function (rw) { return { label: rw.label, name: rw.name, cells: [cell(rw.cells[i])] }; }) });
        });
      }
    });
    if (out.length) { return out; }
    /* the other charts: the block as it stands (up to seven rows), two or three columns */
    all = b.filter(function (bl) { return bl.rows.length >= 3 && bl.cols.length >= 2; });
    all.forEach(function (bl) {
      var idx = bl.cols.map(function (c, i) { return i; }).filter(wanted);
      out.push({ chart: chart.id, title: chart.title, sub: bl.label, word: "", gloss: "", heads: idx.map(function (i) { return bl.cols[i].w; }), first: false,
        rows: bl.rows.map(function (rw) { return { label: rw.label, name: rw.name, cells: idx.map(function (i) { return cell(rw.cells[i]); }) }; }) });
    });
    if (out.length) { return out; }
    /* few rows, many words (the supine): each word a row */
    if (b.length && b.every(function (x) { return sameRows(x, b[0]); }) && b[0].rows.length >= 2) {
      var rows = [];
      b.forEach(function (bl) { bl.cols.forEach(function (c, i) { rows.push({ label: c.w, name: c.w, word: true, cells: bl.rows.map(function (rw) { return cell(rw.cells[i]); }) }); }); });
      if (rows.length >= 3) { out.push({ chart: chart.id, title: chart.title, sub: b[0].label, word: "", gloss: "", heads: b[0].rows.map(function (rw) { return rw.label; }), first: false, rows: rows }); }
    }
    return out;
  }
  /* what the paper asks for: a line { say (Latin in <i>), sub }. A verb's six persons by tense and verb, a noun or an
     adjective by its first form, the others by a line of their own. The line never gives a blank away. */
  var LEMMA = { "c24-periphrastic": "laudō", "c34-hortor-perfect": "hortor", "c34-sequor-perfect-subj": "sequor", "c36-fio-perfect": "fīō", "c36-fio-perfect-subj": "fīō", "c37-eo-perfect": "eō", "c37-eo-perfect-subj": "eō" };
  /* the present begins with the word itself: there the line names the verb by its infinitive */
  var INF = { "laudō": "laudāre", "moneō": "monēre", "sum": "esse", "possum": "posse", "agō": "agere", "capiō": "capere", "audiō": "audīre", "ferō": "ferre", "volō": "velle", "nōlō": "nōlle", "mālō": "mālle",
    "hortor": "hortārī", "fateor": "fatērī", "sequor": "sequī", "mōlior": "mōlīrī", "patior": "patī", "fīō": "fierī", "eō": "īre" };
  var ADDS = { "Indicative": "", "Perfect system": "", "Active": " active", "Passive": " passive", "Perfect passive system": " passive", "Subjunctive": " subjunctive", "Subjunctive active": " subjunctive active", "Subjunctive passive": " subjunctive passive" };
  var GENDER = { "M.": "masculine", "F.": "feminine", "N.": "neuter", "M. and F.": "masculine and feminine" };
  var ASK = {
    "c13-reflexive": ["the reflexive pronoun of the {sub}", ""],
    "c15-unus": ["the forms of “one”", "singular"], "c15-duo": ["the forms of “two”", "plural"], "c15-tres": ["the forms of “three” and “thousands”", "plural"],
    "c19-quis-quid": ["the forms of “who? what?”", "{sub}"],
    "c23-participles-1": ["the participles", "nominative, masculine"], "c23-participles-2": ["the participles", "nominative, masculine"],
    "c25-infinitives-1": ["the infinitives", ""], "c25-infinitives-2": ["the infinitives", ""],
    "c26-comparison": ["the comparatives and superlatives", "nominative, masculine"], "c27-irregular": ["the comparatives and superlatives", "nominative, masculine (<i>multus</i>: neuter)"], "c27-errimus": ["the comparatives and superlatives", "nominative, masculine"],
    "c27-plus": ["the plural of <i>plūs</i>", "“more”"],
    "c32-volo-perfect": ["the perfect system", "{sub}, with the subjunctives"],
    "c33-conditions-1": ["the six conditions", "<i>sī id …, prūdēns …</i>: “if he does this, he is wise”"],
    "c33-conditions-2": ["the six conditions", "<i>sī hoc …, …</i>: “if he says this, he is mistaken”"],
    "c33-conditions-3": ["the six conditions", "<i>sī hoc …, …</i>: “if you read this, you learn”"],
    "c38-supines": ["the supines", ""], "c39-gerund": ["the gerunds", ""]
  };
  function quoted(g) { return g ? "“" + String(g).replace(/\bshall\b/g, "will") + "”" : ""; }
  function ask(s) {
    var tense = /^(present|imperfect|future|perfect|pluperfect|future perfect)( subjunctive)?$/.exec(s.col || ""), a = ASK[s.chart], w, g;
    if (s.persons) {
      w = tense ? LEMMA[s.chart] || s.title.split(":")[0] : s.col;
      if (s.sub === "Passive periphrastic") { return { say: "Fill in the passive periphrastic of <i>" + w + "</i>, " + s.col + ".", sub: quoted(s.gloss) }; }
      a = tense && /^(sum|possum)$/.test(w) ? "" : ADDS[s.sub];
      if (s.rows[0].cells[0].f === w && own(INF, w)) { w = INF[w]; }
      return { say: "Fill in the " + (tense ? s.col + (tense[2] ? "" : a) : s.sub.toLowerCase()) + " of <i>" + w + "</i>.", sub: quoted(s.gloss) };
    }
    if (a) { g = s.sub.toLowerCase(); return { say: "Fill in " + a[0].replace("{sub}", g) + ".", sub: a[1] ? a[1].replace("{sub}", g) : quoted(s.gloss) }; }
    return { say: "Fill in <i>" + s.word.split(",")[0] + "</i>.", sub: quoted(s.gloss) + (own(GENDER, s.sub) ? ", " + GENDER[s.sub] : "") };
  }
  function count(s) { return s.rows.reduce(function (n, r) { return n + r.cells.filter(function (c) { return c.f && c.f !== "\u2014" && c.f !== "-"; }).length; }, 0); }
  function drawChart(P, get, blanks, r, seen) {
    var sheets = [], forms = [];
    P.charts.forEach(function (c) {
      var id = Array.isArray(c) ? c[0] : c, ch = get(id);
      if (!ch) { return; }
      sheetsOf(ch, Array.isArray(c) ? c[1] : null).forEach(function (s) { if (count(s) >= blanks) { sheets.push(s); } });
      ch.blocks.forEach(function (b) { b.rows.forEach(function (rw) { rw.cells.forEach(function (x, i) { if (x.f) { forms.push({ f: x.f, w: b.cols[i].entry || b.cols[i].w, chart: id }); } }); }); });
    });
    if (!sheets.length) { return null; }
    var s = fresh(shuffle(sheets, r), seen, function (x) { return ["chart-" + x.chart + "-" + (x.col || x.sub)]; })[0], spots = [], ans = [], ok = {};
    s.id = "chart-" + s.chart + "-" + (s.col || s.sub);
    s.ask = ask(s);
    /* a long list of words (the nine of facilis and pulcher): six of them */
    if (s.rows.length > 7) { ok = shuffle(s.rows.map(function (x, i) { return i; }), r).slice(0, 6); s.rows = s.rows.filter(function (x, i) { return ok.indexOf(i) >= 0; }); ok = {}; }
    s.rows.forEach(function (rw, i) { rw.cells.forEach(function (c, j) { if (c.f && c.f !== "\u2014" && !(s.first && i === 0 && j === 0)) { spots.push([i, j]); } }); });
    /* the blanks lie as evenly over the columns as they can */
    spots = shuffle(spots, r);
    var per = Math.ceil(blanks / s.heads.length), got = s.heads.map(function () { return 0; }), pick = [];
    spots.forEach(function (x) { if (pick.length < blanks && got[x[1]] < per) { got[x[1]]++; pick.push(x); } });
    spots.forEach(function (x) { if (pick.length < blanks && pick.indexOf(x) < 0) { pick.push(x); } });
    pick.sort(function (a, b) { return s.heads.length > 1 && s.first ? a[1] - b[1] || a[0] - b[0] : a[0] - b[0] || a[1] - b[1]; });
    pick.forEach(function (x, n) { var c = s.rows[x[0]].cells[x[1]]; c.blank = n; ans.push(c.f); ok[c.f] = 1; (c.alts || []).forEach(function (a) { ok[a] = 1; }); });
    /* three more tiles: real forms of the same word that are not the answer to any blank */
    var word = s.word, near = uniq(forms.filter(function (x) { return !ok[x.f] && word && x.w === word; }).map(function (x) { return x.f; }));
    var others = uniq(forms.filter(function (x) { return !ok[x.f] && near.indexOf(x.f) < 0 && x.chart === s.chart; }).map(function (x) { return x.f; }));
    var dec = shuffle(near, r).concat(shuffle(others, r)).slice(0, 3);
    return { sheet: s, tiles: shuffle(ans.concat(dec), r), answers: pick.map(function (x) { var c = s.rows[x[0]].cells[x[1]]; return [c.f].concat(c.alts || []); }), extra: dec.length };
  }

  /* ---------------------------------------------------------------- part 3: the chapter's grammar */
  /* two questions that would answer each other never meet on one paper: the same Latin asked twice, or the answer of
     one printed in the other; nor do two that read alike to the last word */
  function marksOf(q) {
    var t = [], m, re = /<i>([^<]+)<\/i>/g;
    while ((m = re.exec(q.prompt || ""))) { t.push(plain(m[1]).toLowerCase()); }
    if (q.words) { t.push(q.words.map(function (w) { return w.w; }).join(" ").toLowerCase()); }
    var a = (q.options || []).filter(function (o) { return o.k === q.answer; })[0];
    return { page: plain(q.prompt) + " " + (q.words || []).map(function (w) { return w.w; }).join(" "), say: t, ans: a && (a.latin || q.gap) ? plain(a.label).toLowerCase() : "" };
  }
  function clash(a, b) {
    var A = marksOf(a), B = marksOf(b);
    if (A.page === B.page) { return true; }
    if (A.say.some(function (x) { return x.length > 2 && B.say.indexOf(x) >= 0; })) { return true; }
    if (a.words && b.words && plain(a.translation) && plain(a.translation) === plain(b.translation)) { return true; }
    return !!(A.ans && A.ans === B.ans) || !!(A.ans && A.ans.length > 3 && B.say.indexOf(A.ans) >= 0) || !!(B.ans && B.ans.length > 3 && A.say.indexOf(B.ans) >= 0);
  }
  /* how a question is asked: its prompt without the Latin and the English it quotes */
  function wording(q) { return plain(String(q.prompt || "").replace(/<i>[^<]*<\/i>/g, "~").replace(/“[^”]*”/g, "“”")); }
  /* the way of asking together with the right answer */
  function sum(q) { return wording(q) + " = " + plain((q.options.filter(function (o) { return o.k === q.answer; })[0] || {}).label); }
  /* the same word marked in another sentence, asked in the same way and with the same right answer: hardly another question */
  function repeats(a, b) {
    function say(q) { return (q.words || []).filter(function (w) { return w.t; }).map(function (w) { return w.w.toLowerCase(); }).join(" "); }
    return !!say(a) && say(a) === say(b) && sum(a) === sum(b);
  }
  function drawGrammar(P, file, n, r, seen) {
    var topics = shuffle(P.topics.map(function (id) { return { id: id, qs: fresh(shuffle((file(id) || { questions: [] }).questions.filter(function (q) { return Array.isArray(q.options) && q.options.length > 2 && !q.chart && (!P.only || !P.only[id] || P.only[id].indexOf(q.id) >= 0); }), r), seen, function (q) { return [q.id]; }) }; }), r), out = [], round = 0, asked = {};
    while (out.length < n && round < 20) {
      topics.forEach(function (t) {
        if (out.length >= n || !t.qs.length) { return; }
        /* of the file's questions the one that meets no like of it on the paper, was not on the last ones, and is asked
           in a way that is not on the paper three times already, or twice with the same right answer */
        var at = 0, low = Infinity;
        t.qs.forEach(function (q, i) {
          var k = asked[wording(q)] || 0, c = (seen.indexOf(q.id) >= 0 ? 100 : 0) + (k > 2 ? k : 0) + (asked[sum(q)] > 1 ? 5 : 0);
          if (c < low && out.some(function (o) { return repeats(o.q, q); })) { c += 10; }
          if (c < low && out.some(function (o) { return clash(o.q, q); })) { c += 1000; }
          if (c < low) { low = c; at = i; }
        });
        if (low >= 1000 && round > 0) { return; }
        [wording(t.qs[at]), sum(t.qs[at])].forEach(function (w) { asked[w] = (asked[w] || 0) + 1; });
        out.push({ q: t.qs.splice(at, 1)[0], topic: t.id });
      });
      round++;
    }
    /* the topics in the chapter's order, easy to hard as the case files are */
    return out.sort(function (a, b) { return P.topics.indexOf(a.topic) - P.topics.indexOf(b.topic); });
  }

  /* ---------------------------------------------------------------- the paper */
  function draw(chapter, src, opt) {
    var P = src.plan.chapters[chapter], r = (opt && opt.random) || Math.random, seen = (opt && opt.seen) || [];
    if (!P) { return null; }
    var chart = P.charts.length ? drawChart(P, src.chart, 6, r, seen) : null;
    var nw = chart ? 5 : 8, ng = chart ? 11 : 14, items = [], parts = [], sheet = [], gram, sent = [], line, met;
    function part(key, name, list) { if (list.length) { parts.push({ key: key, name: name, from: items.length, to: items.length + list.length - 1, points: list.reduce(function (n, x) { return n + x.points; }, 0) }); list.forEach(function (x) { x.part = key; items.push(x); }); } }
    function cards(q) { return q.shuffle === false ? q.options.slice() : shuffle(q.options, r); }
    if (chart) { sheet.push({ kind: "chart", points: chart.answers.length, sheet: chart.sheet, tiles: chart.tiles, answers: chart.answers, id: chart.sheet.id }); }
    gram = drawGrammar(P, src.file, ng, r, seen).map(function (x) { return { kind: "choice", points: 1, q: x.q, topic: x.topic, opts: cards(x.q) }; });
    [P.en, P.la].forEach(function (id) {
      var f = src.file(id), qs = f ? fresh(shuffle(f.questions, r), seen, function (q) { return [q.id]; }) : [];
      qs.filter(function (q) { return q.words && q.words.length >= 3; }).slice(0, 2).forEach(function (q) {
        var t = src.tiles(q).map(function (x) { return x.t; }).concat((q.decoys || []).map(function (d) { return d.t; }));
        sent.push({ kind: "tiles", points: 2, q: q, topic: id, tiles: shuffle(t, r), need: src.tiles(q).length });
      });
    });
    line = latinOf(sheet.concat(gram, sent));
    met = P.words.filter(function (w) { return stems(w).some(function (y) { return line.some(function (t) { return y.slice(-1) === "$" ? t === y.slice(0, -1) : t.indexOf(y) === 0; }); }); }).map(function (w) { return w.id; });
    part("words", "Words", drawWords(P, nw, r, seen, met).map(function (q) { return { kind: "choice", points: 1, q: q, opts: cards(q) }; }));
    part("chart", "Chart", sheet);
    part("grammar", "Grammar", gram);
    part("say", "Sentences", sent);
    items.forEach(function (x) { x.id = x.id || x.q.id; });
    return { chapter: +chapter, parts: parts, items: items, points: items.reduce(function (n, x) { return n + x.points; }, 0) };
  }
  /* ---------------------------------------------------------------- the marks */
  function mark(item, given, judge) {
    if (item.kind === "choice") { return { got: given === item.q.answer ? 1 : 0, of: 1 }; }
    if (item.kind === "chart") {
      var cells = item.answers.map(function (a, i) { return !!given && given[i] !== null && given[i] !== undefined && a.indexOf(item.tiles[given[i]]) >= 0; });
      return { got: cells.filter(Boolean).length, of: cells.length, cells: cells };
    }
    /* a sentence: two points, or one when a single tile is wrong, missing or out of place */
    var line = (given || []).map(function (i) { return item.tiles[i]; });
    if (!line.length) { return { got: 0, of: 2 }; }
    var j = judge(item.q, line), rest;
    if (j.ok) { return { got: 2, of: 2, res: j }; }
    if (j.slip === "order") { rest = (j.marks || []).length <= 2; }
    else if (j.slip === "decoy") { rest = (j.marks || []).length === 1 && line.length === item.need; }
    else { rest = line.length === item.need - 1; }
    return { got: rest ? 1 : 0, of: 2, res: j };
  }
  /* a short sign of a paper: the same questions with the same cards and tiles in the same order have the same sign */
  function sign(paper) {
    var s = paper.items.map(function (x) { return x.id + ":" + (x.opts ? x.opts.map(function (o) { return o.k; }) : x.tiles).join(","); }).join("|"), h = 5381, i;
    for (i = 0; i < s.length; i++) { h = ((h << 5) + h + s.charCodeAt(i)) | 0; }
    return (h >>> 0).toString(36) + "-" + s.length.toString(36);
  }
  root.CD_TEST_DRAW = { draw: draw, mark: mark, sign: sign, sheetsOf: sheetsOf, ask: ask, clash: clash, same: same };
})(typeof window !== "undefined" ? window : this);
