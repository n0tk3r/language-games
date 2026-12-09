/*!
 * Case Detective: the "Every verb" drill (window.CD_VERB_DRILL).
 *
 * A plain script, the twin of js/noundrill.js: it sets window.CD_VERB_DRILL and has no other effect (no DOM, no
 * storage, no requests). It reads the verb table, window.CD_VERBS (js/verbs.js), each time it is called, so the
 * two files may be loaded in either order.
 *
 * The forms are made here from each verb's principal parts, the way the book teaches them: the present stem
 * from the infinitive (laudā-re, monē-re, da-re), then the tense sign and the personal ending. sum comes from a
 * table, and possum from sum's table with pot- in front (pos- before an s: pos-sum; pot- before a vowel: pot-es,
 * pot-eram, pot-erō) and its own infinitive posse. The forms of every ready chapter are held by the tests against the charts of the reference and a
 * reviewed list of every form a file may ask, so no form reaches a player that was not read.
 *
 * A file of chapter N asks the verbs of chapters 1 to N, in the cells the book has taught by chapter N:
 *   from chapter 1: the present, the infinitive and the imperative (singular and plural) of the 1st and 2nd
 *   conjugations; from chapter 4: the present and the infinitive of sum; from chapter 5: the imperfect and the
 *   future of the 1st and 2nd conjugations; from chapter 6 (2.7): the imperfect and the future of sum, and possum
 *   (present, imperfect, future and the infinitive posse; no imperative of sum or possum, and no "versions" kind
 *   for them: their English has one version, “I can / am able”). Ready chapters: 1 to 6. Verbs never drilled: salveō (a greeting,
 *   in the Notebook only) and the harsh verbs of later chapters.
 *   Two marks of the verb table narrow the English: "imp:no" (dēbeō, habeō, satiō, cēnō, valeō): the imperative
 *   is never asked, as its order would be odd ("owe!") or would mislead (valē is “good-bye” in the book);
 *   "no-ing" (amō, dēbeō, habeō, valeō): the "-ing" English reads oddly, so the imperfect is "used to ___"
 *   alone ("I used to love") and the versions kind never asks the verb.
 *
 * Cell keys: "pres.1s" ... "pres.3p", "impf.*", "fut.*", "imp.sg", "imp.pl", "inf.pres".
 * Question ids: "v-<verb id>-<kind>-<cell>", for example "v-ch01-laudo-en-impf.3p"; for the kinds that turn one
 * form into another, "<from>><to>": "v-ch01-laudo-tense-pres.3p>impf.3p". (The noun drill's ids start "n-".)
 *
 * Kinds (every one a question of type 'choice' in the shape of CD_DATA, data.js):
 *   en        the form from English: "Which form of laudō, laudāre means “they were praising”?" (Latin cards)
 *   name      name the form: "What form of laudō, laudāre is laudābitis?" (English cards: label, sub, short)
 *             (2.6: the headword's own form: "Which form is laudō?")
 *   tense     change the tense (from chapter 5): "Put laudant into the imperfect." (Latin cards; chapter 6: est into
 *             the future, potest into the imperfect)
 *   number    change the number (chapters 1 to 4): "Make laudat plural." (Latin cards)
 *   versions  one form, several English versions: "One way to say vocat is “he / she / it calls”." (English cards)
 *   mood      the infinitive and the imperative: "Which form is the infinitive of moneō?" (Latin cards)
 *   chart     the one-gap chart: the six forms of one verb in one tense, in Wheelock's layout, one row empty;
 *             four Latin cards. The question has the optional field chart (see below). From chapter 5 a chart is
 *             of a tense new in the chapter: the imperfect or the future; in chapter 6 also possum's present.
 * New in a round (about half of it): chapter 1 every question; chapter 4 its verbs sum and iuvō; from chapter 5 the
 * cells first taught in the chapter (chapter 5 the imperfect and future; chapter 6 sum's imperfect and future and
 * every form of possum).
 * The cards of a question are the right one and only real forms of the same verb (or their English) that a file
 * of that chapter may ask. Option keys: every card's key is the cell it stands for ("impf.3p"; for the versions
 * kind the cell and the version, "pres.3s/ing"), a Latin card's label is the form (latin: true). A key is never
 * the form itself, which can look like a case key (dō: dat), and never a case or job key. answer, the keys of
 * whyNot and a clue's eliminates are such keys.
 *
 * The chart field (kind chart only), drawn by the engine as evidence above the cards:
 *   chart: { title, caption, tense, verb, rows: [ { p, who, label, form, gap? } x 6 ] }
 *   title: the heading, which may hold <i> (Latin) like a prompt: "The <b>imperfect</b> of <i>laudō</i>";
 *   caption: the same as plain text, for a screen reader; tense: "pres" | "impf" | "fut"; verb: the verb's id;
 *   rows: Wheelock's six rows (1st, 2nd, 3rd singular, then plural): p the person key, who the English pronoun
 *   ("I", "you (sg.)", "he / she / it", "we", "you (pl.)", "they"), label its name ("3rd person singular"),
 *   form the Latin form (plain text); exactly one row has gap: true. Its form is the right card's label: it is
 *   shown as an empty slot until the question is answered, then the right form drops in (as words with gap: true).
 *
 * API (a verb is an item of CD_VERBS.verbs, or its id):
 *   verbs(chapterMax)               the drilled verbs of chapters 1 to chapterMax, in book order
 *   cells(verb, chapter)            the cells a file of that chapter may ask of the verb (book order)
 *   form(verb, cell)                { f, stem, sign, end, ... } the form and its parts, or null
 *   english(verb, cell)             the English of a cell, every version: "they praise, are praising, do praise"
 *   versions(verb, cell)            the English versions one by one, with the pronoun
 *   question(verb, kind, cell, chapter)  one Question, or null
 *   draw(chapter, count, rng)       count (default 10) questions for the "Every verb" file of that chapter
 *   file(chapter, grade, n)         that file in the shape of CD_DATA.files (questions: [], verbDrill), or null
 *   table(verb, chapter)            every form a file of that chapter may ask, by tense, with its English
 *   groups(chapterMax)              every verb up to that chapter for a Notebook list, by chapter, latest first
 *   label(cell)                     the English name of a cell: "3rd person plural, imperfect"
 *   ready                           the chapters whose forms are all checked: draw() works for them
 *   files                           the chapters that have an "Every verb" file in this release
 *
 * Texts follow the rules of data.js: inline tags <b>, <i>, <u> only; Latin in <i>, exactly as the forms are
 * made; endings and signs in <b>-…</b>; curly quotes and apostrophes; no em-dash; “you (sg.)”, “you (pl.)”,
 * “he / she / it”. Option labels and subs, and recap items, are plain text (the game escapes them).
 */
(function (root) {
  "use strict";

  var P = ["1s", "2s", "3s", "1p", "2p", "3p"];
  var TENSES = ["pres", "impf", "fut"];
  var TENSE = { pres: "present", impf: "imperfect", fut: "future" };
  var PERSON = { "1s": "1st person singular", "2s": "2nd person singular", "3s": "3rd person singular", "1p": "1st person plural", "2p": "2nd person plural", "3p": "3rd person plural" };
  var PSHORT = { "1s": "1st sg.", "2s": "2nd sg.", "3s": "3rd sg.", "1p": "1st pl.", "2p": "2nd pl.", "3p": "3rd pl." };
  var WHO = { "1s": "I", "2s": "you (sg.)", "3s": "he / she / it", "1p": "we", "2p": "you (pl.)", "3p": "they" };
  var COUNT = 10;
  /* the chapters whose every form is held against a frozen list of checked forms (a chapter is ready only if every one before it is) */
  var READY = [1, 2, 3, 4, 5, 6];
  var LAST = READY[READY.length - 1];
  /* the chapters with an "Every verb" file in this release (chapters 2 and 3 add no verb grammar) */
  var FILES = [1, 4, 5, 6];
  /* the book's model verbs: the chart question draws them twice as often */
  var MODELS = { "ch01-laudo": 1, "ch01-moneo": 1 };
  var NUM_WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  var GRADE_WORDS = { 6: "6th", 7: "7th", 8: "8th", 9: "9th" };

  /* ------------------------------------------------------------ helpers */
  function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  function ends(s, p) { return typeof p === "string" && p.length > 0 && String(s).slice(-p.length) === p; }
  /* (2.8) the first letter capitalized, after any tags the text begins with: a sentence that starts with a Latin word
     starts with its capital too ("<i>tolerō</i> goes like ..." gives "<i>Tolerō</i> goes like ...") */
  function cap(s) { var t = /^(?:<[^>]*>)*/.exec(s)[0]; return t + s.charAt(t.length).toUpperCase() + s.slice(t.length + 1); }
  function numWord(x) { return NUM_WORDS[x] || String(x); }
  function la(s) { return "<i>" + s + "</i>"; }
  function end(e) { return "<b>-" + e + "</b>"; }
  function sign(s) { return "<b>-" + s + "-</b>"; }
  function q(s) { return "“" + s + "”"; }
  /* (2.6) a quoted meaning at the end of a sentence: the period goes inside the closing quote, and none follows an
     order that ends in "!" (“warn!”) */
  function qEnd(s) { return q(s) + (/[!?]$/.test(s) ? "" : "."); }
  function has(list, x) { return list.indexOf(x) >= 0; }
  function special(v, s) { return !!v.special && has(v.special, s); }
  function joinWords(list, conj) {
    if (list.length < 2) { return list[0] || ""; }
    return list.slice(0, -1).join(", ") + " " + conj + " " + list[list.length - 1];
  }
  function tenseOf(cell) { return String(cell).split(".")[0]; }
  function personOf(cell) { return String(cell).split(".")[1]; }
  function finite(cell) { return has(TENSES, tenseOf(cell)); }
  /* "s", "p", or "" for a cell with no number (the infinitive) */
  function numberOf(cell) {
    if (finite(cell)) { return personOf(cell).charAt(1); }
    if (cell === "imp.sg") { return "s"; }
    if (cell === "imp.pl") { return "p"; }
    return "";
  }
  function otherNumber(p) { return p.charAt(0) + (p.charAt(1) === "s" ? "p" : "s"); }

  /* ------------------------------------------------------------ the table */
  function table() { var V = root.CD_VERBS; return V && Array.isArray(V.verbs) ? V.verbs : []; }
  function byId(id) {
    var list = table();
    for (var i = 0; i < list.length; i++) { if (list[i].id === id) { return list[i]; } }
    return null;
  }
  function verbOf(x) { return typeof x === "string" ? byId(x) : (x && typeof x === "object" && x.parts ? x : null); }
  function drilled(v) { return !!v && !special(v, "drill:no") && !special(v, "check-sense"); }
  function isSum(v) { return v.headword === "sum" && v.conj === "irregular"; }
  /* (2.7) possum: pot- plus the forms of sum (pos- before an s), with its own infinitive posse */
  function isPossum(v) { return v.headword === "possum" && v.conj === "irregular"; }
  function irr(v) { return isSum(v) || isPossum(v); }
  /* a verb whose English is "be ..." has one English version in each tense */
  function beVerb(v) { return v.gloss === "be" || /^be /.test(v.gloss); }
  /* no-ing: a verb whose "-ing" English reads oddly (amō, dēbeō, habeō, valeō): its imperfect is "used to ___"
     alone, and the versions kind never asks it */
  function noIng(v) { return special(v, "no-ing"); }

  /* ------------------------------------------------------------ scope */
  function readyChapter(c) { var x = +c; return x === Math.floor(x) && has(READY, x) ? x : 0; }
  /* the chapter from which a file may ask a cell of a verb (0: never in this release) */
  function cellFrom(v, cell) {
    if (!drilled(v) || v.voice !== "active") { return 0; }
    var t = tenseOf(cell);
    if (isSum(v)) {
      if (t === "pres" && has(P, personOf(cell))) { return 4; }
      if (cell === "inf.pres") { return 4; }
      /* (2.7) the imperfect and the future of sum: chapter 6 */
      if ((t === "impf" || t === "fut") && has(P, personOf(cell))) { return 6; }
      return 0;
    }
    if (isPossum(v)) {
      if (has(TENSES, t) && has(P, personOf(cell))) { return 6; }
      if (cell === "inf.pres") { return 6; }
      return 0;
    }
    if (v.conj !== "1" && v.conj !== "2") { return 0; }
    /* imp:no: an order that makes no sense or misleads ("owe!"; valē is "good-bye" in the book): never asked */
    if ((cell === "imp.sg" || cell === "imp.pl") && special(v, "imp:no")) { return 0; }
    if (t === "pres" && has(P, personOf(cell))) { return 1; }
    if (cell === "imp.sg" || cell === "imp.pl" || cell === "inf.pres") { return 1; }
    if ((t === "impf" || t === "fut") && has(P, personOf(cell))) { return 5; }
    return 0;
  }
  var ALL_CELLS = (function () {
    var out = [];
    TENSES.forEach(function (t) { P.forEach(function (p) { out.push(t + "." + p); }); });
    return out.concat(["imp.sg", "imp.pl", "inf.pres"]);
  })();
  function cells(verb, chapter) {
    var v = verbOf(verb), C = readyChapter(chapter);
    if (!v || !C || v.chapter > C) { return []; }
    return ALL_CELLS.filter(function (c) { var f = cellFrom(v, c); return f > 0 && f <= C && form(v, c) !== null; });
  }
  function verbs(chapterMax) {
    var C = chapterMax === undefined || chapterMax === null ? Infinity : +chapterMax;
    return table().filter(function (v) { return v.chapter <= C && drilled(v) && ALL_CELLS.some(function (c) { return cellFrom(v, c) > 0; }); });
  }
  function drillable(C) { return table().filter(function (v) { return v.chapter <= C && cells(v, C).length > 0; }); }

  /* ------------------------------------------------------------ the forms */
  var PERS_END = { pres: ["ō", "s", "t", "mus", "tis", "nt"], impf: ["m", "s", "t", "mus", "tis", "nt"], fut: ["ō", "s", "t", "mus", "tis", "nt"] };
  var SUM = {
    pres: ["sum", "es", "est", "sumus", "estis", "sunt"],
    impf: ["eram", "erās", "erat", "erāmus", "erātis", "erant"],
    fut: ["erō", "eris", "erit", "erimus", "eritis", "erunt"]
  };
  /* the personal endings of sum's forms (the future's 1st singular is erō) */
  var SUM_END = { pres: ["m", "s", "t", "mus", "tis", "nt"], impf: ["m", "s", "t", "mus", "tis", "nt"], fut: ["ō", "s", "t", "mus", "tis", "nt"] };
  var LONG = { "ā": "a", "ē": "e", "ī": "i", "ō": "o", "ū": "u" };
  function shortLast(s) { var c = s.slice(-1); return own(LONG, c) ? s.slice(0, -1) + LONG[c] : s; }
  /* the present stem of the 1st and 2nd conjugations: the infinitive less -re (laudā-, monē-, da-) */
  function presStem(v) {
    var inf = v.parts[1] || "";
    if (v.conj === "1" && (ends(inf, "āre") || ends(inf, "are"))) { return inf.slice(0, -2); }
    if (v.conj === "2" && ends(inf, "ēre")) { return inf.slice(0, -2); }
    return null;
  }
  function root3(v) { var inf = v.parts[1] || ""; return ends(inf, "ere") ? inf.slice(0, -3) : (ends(inf, "īre") ? inf.slice(0, -3) : null); }
  /* the parts of a form: { f, stem, sign, end, drop?, short?, keep?, over? }
     drop: the stem's vowel drops out before -ō (laudō); keep: the 2nd conjugation keeps its e, short (moneō);
     short: a long vowel is short before -m, -t, -nt (laudat, laudābam); over: the cell is one of the verb's own
     forms (dō: dās, dā). */
  function build(v, cell) {
    var t = tenseOf(cell), p = personOf(cell), i = P.indexOf(p), d = null;
    if (isSum(v)) {
      if (own(SUM, t) && i >= 0) { return { f: SUM[t][i], stem: "", sign: "", end: SUM_END[t][i], whole: true }; }
      if (cell === "inf.pres") { return { f: "esse", stem: "", sign: "", end: "", whole: true }; }
      return null;
    }
    /* possum: pot- plus the form of sum in the same cell; pos- before an s (pos-sum, pos-sumus, pos-sunt).
       pre: pot- or pos-; of: the form of sum it is built on */
    if (isPossum(v)) {
      if (own(SUM, t) && i >= 0) { var of = SUM[t][i], pre = of.charAt(0) === "s" ? "pos" : "pot"; return { f: pre + of, stem: "", sign: "", end: SUM_END[t][i], whole: true, pre: pre, of: of }; }
      if (cell === "inf.pres") { return { f: "posse", stem: "", sign: "", end: "", whole: true }; }
      return null;
    }
    var st = v.conj === "1" || v.conj === "2" ? presStem(v) : null;
    if (st !== null) {
      var longStem = own(LONG, st.slice(-1));
      if (t === "pres" && i >= 0) {
        var e = PERS_END.pres[i];
        if (i === 0) {
          d = v.conj === "1" ? { f: st.slice(0, -1) + "ō", stem: st, sign: "", end: "ō", drop: true } : { f: shortLast(st) + "ō", stem: st, sign: "", end: "ō", keep: true };
        } else if (e === "t" || e === "nt") {
          d = { f: shortLast(st) + e, stem: st, sign: "", end: e, short: longStem };
        } else {
          d = { f: st + e, stem: st, sign: "", end: e };
        }
      } else if (t === "impf" && i >= 0) {
        var ei = PERS_END.impf[i], sh = ei === "m" || ei === "t" || ei === "nt";
        d = { f: st + (sh ? "ba" : "bā") + ei, stem: st, sign: "bā", end: ei, short: sh };
      } else if (t === "fut" && i >= 0) {
        var ef = PERS_END.fut[i];
        d = { f: st + (i === 0 ? "b" : i === 5 ? "bu" : "bi") + ef, stem: st, sign: "bi", end: ef, drop: i === 0, toU: i === 5 };
      } else if (cell === "imp.sg") {
        d = { f: st, stem: st, sign: "", end: "" };
      } else if (cell === "imp.pl") {
        d = { f: st + "te", stem: st, sign: "", end: "te" };
      } else if (cell === "inf.pres") {
        d = { f: st + "re", stem: st, sign: "", end: "re" };
      }
    } else if (v.conj === "3" || v.conj === "3-io" || v.conj === "4") {
      /* the present system of the 3rd, 3rd -iō and 4th conjugations (not asked before chapters 8 and 10) */
      var r = root3(v);
      if (r === null) { return null; }
      var io = v.conj !== "3", i4 = v.conj === "4" ? "ī" : "i";
      var T3 = {
        pres: v.conj === "3" ? ["ō", "is", "it", "imus", "itis", "unt"] : ["iō", i4 + "s", "it", i4 + "mus", i4 + "tis", "iunt"],
        impf: (io ? ["iēbam", "iēbās", "iēbat", "iēbāmus", "iēbātis", "iēbant"] : ["ēbam", "ēbās", "ēbat", "ēbāmus", "ēbātis", "ēbant"]),
        fut: (io ? ["iam", "iēs", "iet", "iēmus", "iētis", "ient"] : ["am", "ēs", "et", "ēmus", "ētis", "ent"])
      };
      if (own(T3, t) && i >= 0) { d = { f: r + T3[t][i], stem: r, sign: "", end: T3[t][i] }; }
      else if (cell === "imp.sg") { d = { f: r + (v.conj === "4" ? "ī" : "e"), stem: r, sign: "", end: "" }; }
      else if (cell === "imp.pl") { d = { f: r + i4 + "te", stem: r, sign: "", end: "te" }; }
      else if (cell === "inf.pres") { d = { f: r + (v.conj === "4" ? "īre" : "ere"), stem: r, sign: "", end: "re" }; }
      if (d && cell === "imp.sg") {
        (v.special || []).forEach(function (s) { if (/^imp-sg:/.test(s)) { d.f = s.slice(7); d.over = true; } });
      }
    }
    if (d && v.forms && own(v.forms, cell)) { d.f = v.forms[cell]; d.over = true; }
    return d;
  }
  function form(verb, cell) {
    var v = verbOf(verb);
    return v && has(ALL_CELLS, cell) && v.voice === "active" ? build(v, cell) : null;
  }
  function f(v, cell) { var d = build(v, cell); return d ? d.f : null; }

  /* ------------------------------------------------------------ English */
  function versions(verb, cell) {
    var v = verbOf(verb);
    if (!v) { return []; }
    var e = v.en, t = tenseOf(cell), p = personOf(cell);
    if (cell === "inf.pres") { return ["to " + e.v]; }
    if (cell === "imp.sg" || cell === "imp.pl") { return [e.v + "!"]; }
    if (!has(TENSES, t) || !has(P, p)) { return []; }
    var w = WHO[p], sg3 = p === "3s", one = p === "1s" || p === "3s";
    /* (2.7) possum: one version in each tense, both of its English verbs: “I can / am able”, “I could / was able” */
    if (isPossum(v)) {
      if (t === "pres") { return [w + " can / " + (p === "1s" ? "am" : sg3 ? "is" : "are") + " able"]; }
      if (t === "impf") { return [w + " could / " + (one ? "was" : "were") + " able"]; }
      return [w + " will be able"];
    }
    if (beVerb(v)) {
      var rest = e.v.slice(2).replace(/^ /, ""), tail = rest ? " " + rest : "";
      if (t === "pres") { return [w + " " + (p === "1s" ? "am" : sg3 ? "is" : "are") + tail]; }
      if (t === "impf") { return [w + (noIng(v) ? " used to " + e.v : " " + (one ? "was" : "were") + tail)]; }
      return [w + " will be" + tail];
    }
    if (t === "pres") { return [w + " " + (sg3 ? e.s : e.v), w + " " + (p === "1s" ? "am" : sg3 ? "is" : "are") + " " + e.ing, w + " " + (sg3 ? "does" : "do") + " " + e.v]; }
    if (t === "impf") { return noIng(v) ? [w + " used to " + e.v] : [w + " " + (one ? "was" : "were") + " " + e.ing, w + " used to " + e.v]; }
    return [w + " will " + e.v];
  }
  /* every version in one line, the pronoun once: "I praise, am praising, do praise" */
  function english(verb, cell) {
    var list = versions(verb, cell), p = personOf(cell);
    if (!list.length) { return ""; }
    if (!finite(cell)) { return list[0]; }
    var w = WHO[p] + " ";
    return list[0] + list.slice(1).map(function (s) { return ", " + s.slice(w.length); }).join("");
  }
  /* the short version of the English for a card or a prompt: one version only */
  function en1(v, cell) { return versions(v, cell)[0] || ""; }

  /* ------------------------------------------------------------ names */
  function oneTense(C) { return C < 5; }
  /* the name of a cell in a sentence: "the 3rd person plural of the imperfect" */
  function cellName(cell) {
    if (cell === "imp.sg") { return "imperative singular"; }
    if (cell === "imp.pl") { return "imperative plural"; }
    if (cell === "inf.pres") { return "infinitive"; }
    return PERSON[personOf(cell)] + " of the " + TENSE[tenseOf(cell)];
  }
  /* the label of an English card: the tense only where the file knows more than one */
  function label(cell, chapter) {
    if (cell === "imp.sg") { return "Imperative singular"; }
    if (cell === "imp.pl") { return "Imperative plural"; }
    if (cell === "inf.pres") { return "Infinitive"; }
    if (!finite(cell)) { return ""; }
    var C = +chapter;
    return PERSON[personOf(cell)] + (C && oneTense(C) ? "" : ", " + TENSE[tenseOf(cell)]);
  }
  function shortLabel(cell, chapter) {
    if (cell === "imp.sg") { return "Imp. sg."; }
    if (cell === "imp.pl") { return "Imp. pl."; }
    if (cell === "inf.pres") { return "Inf."; }
    var C = +chapter;
    return PSHORT[personOf(cell)] + (C && oneTense(C) ? "" : " " + TENSE[tenseOf(cell)]);
  }
  /* the verb as the prompt names it: the first two parts, or the headword alone where the second part (the
     infinitive) or the first (the 1st person singular) is the very form asked */
  function named(v, hide) {
    return la(hide ? v.headword : v.parts[0] + ", " + v.parts[1]);
  }

  /* ------------------------------------------------------------ texts from the forms */
  function vowelOf(st) { return st.slice(-1); }
  /* how a form is built, from its own parts: "the stem laudā- plus the ending -nt; the ā is short before -nt" */
  function howBuilt(v, cell) {
    var d = build(v, cell), st = d.stem, t = tenseOf(cell);
    if (d.whole) { return ""; }
    if (v.conj !== "1" && v.conj !== "2") { return ""; }
    var s = "", V = vowelOf(st), note = "";
    if (t === "pres") {
      s = "the stem " + la(st + "-") + " plus the ending " + end(d.end);
      if (d.drop) { note = "the " + la(V) + " of the stem drops out before " + end("ō"); }
      if (d.keep) { note = "the stem keeps its " + la(LONG[V] || V) + ", short, before " + end("ō"); }
      if (d.short) { note = "the " + la(V) + " is short before " + end(d.end); }
    } else if (t === "impf") {
      s = "the stem " + la(st + "-") + ", the sign " + sign("bā") + " and the ending " + end(d.end);
      if (d.short) { note = "the " + la("ā") + " of " + sign("bā") + " is short before " + end(d.end); }
    } else if (t === "fut") {
      s = "the stem " + la(st + "-") + ", the sign " + sign("bi") + " and the ending " + end(d.end);
      if (d.drop) { note = "before " + end("ō") + " the " + la("i") + " of " + sign("bi") + " drops out"; }
      if (d.toU) { note = "before " + end("nt") + " the " + la("i") + " of " + sign("bi") + " becomes " + la("u"); }
    } else if (cell === "imp.sg") {
      s = d.over ? "" : "the stem " + la(st + "-") + " alone, with no ending";
    } else if (cell === "imp.pl") {
      s = "the stem " + la(st + "-") + " plus " + end("te");
    } else if (cell === "inf.pres") {
      s = "the stem " + la(st + "-") + " plus " + end("re");
    }
    if (d.over) { s = ""; note = ""; }
    return s + (note ? "; " + note : "");
  }
  /* dō: the short a, said with the forms the chapter knows */
  function doNote(v, C) {
    if (!special(v, "short-a")) { return ""; }
    var shortOnes = ["inf.pres", "pres.1p", "pres.2p"].concat(C >= 5 ? ["impf.1s", "fut.1s"] : []).map(function (c) { return la(f(v, c)); });
    var longOnes = ["pres.2s", "imp.sg"].map(function (c) { return la(f(v, c)); });
    return la(v.headword) + " has a short " + la("a") + ": " + joinWords(shortOnes, "and") + ". Only " + joinWords(longOnes, "and") + " have a long " + la("ā") + ".";
  }
  /* (2.7) sum and possum in chapter 6: the letter after er- tells the imperfect from the future, and possum's pot- turns
     into pos- before an s; said with the verb's own forms of the same person */
  function erNote(v, cell, C) {
    if (!irr(v) || !finite(cell) || C < 6) { return ""; }
    var t = tenseOf(cell), p = personOf(cell), a = f(v, "impf." + p), b = f(v, "fut." + p), out = [];
    if (t !== "pres") { out.push("In the imperfect an " + la("a") + " or " + la("ā") + " comes after " + la("er-") + " (" + la(a) + "); in the future " + la("ō") + ", " + la("i") + " or " + la("u") + " (" + la(b) + ")."); }
    if (isPossum(v) && t === "pres") { out.push(build(v, cell).pre === "pos" ? "Before an " + la("s") + ", " + la("pot-") + " turns into " + la("pos-") + "." : "Before a vowel it stays " + la("pot-") + "."); }
    return out.join(" ");
  }
  function conjNote(v, cell) {
    if (cell !== "inf.pres" || irr(v)) { return ""; }
    var d = build(v, cell), V = vowelOf(d.stem);
    if (v.conj === "1" && V === "ā") { return "Its " + end("āre") + " shows the first conjugation."; }
    if (v.conj === "2" && V === "ē") { return "Its " + end("ēre") + " shows the second conjugation."; }
    return "";
  }
  /* the why of a form: what it is, how it is built, and its English */
  function whyForm(v, cell, C) {
    var d = build(v, cell), s = la(d.f) + " is the <b>" + cellName(cell) + "</b>";
    if (isSum(v)) {
      s += " of " + la("sum") + (cell === "inf.pres" ? ", the second form of its dictionary entry." : ", which is irregular: learn its forms as words.");
    } else if (isPossum(v)) {
      s += " of " + la("possum") + (cell === "inf.pres" ? ", the second form of its dictionary entry." : ": " + la(d.pre + "-") + " plus " + la(d.of) + ", the same form of " + la("sum") + ".");
    } else {
      var how = howBuilt(v, cell);
      s += how ? ": " + how + "." : ".";
    }
    var meaning = finite(cell) ? english(v, cell) : en1(v, cell);
    var out = [s];
    if (cell === "imp.sg") { out.push("It gives an order to one person: " + qEnd(meaning)); }
    else if (cell === "imp.pl") { out.push("It gives an order to more than one person: " + qEnd(meaning)); }
    else { out.push("It means " + qEnd(meaning)); }
    var en = erNote(v, cell, C);
    if (en) { out.push(en); }
    var cn = conjNote(v, cell);
    if (cn) { out.push(cn); }
    var dn = doNote(v, C);
    if (dn) { out.push(dn); }
    return out.join(" ");
  }
  /* what a wrong Latin card is: "laudābunt is the 3rd person plural of the future: “they will praise”." */
  function whatLatin(v, cell) {
    var d = build(v, cell);
    if (cell === "imp.sg") { return la(d.f) + " is the imperative singular, an order to one person: " + qEnd(en1(v, cell)); }
    if (cell === "imp.pl") { return la(d.f) + " is the imperative plural, an order to more than one person: " + qEnd(en1(v, cell)); }
    return la(d.f) + " is the " + cellName(cell) + ": " + qEnd(en1(v, cell));
  }

  /* ------------------------------------------------------------ cards and clues
     A card: { cell, k, label, sub?, short?, latin?, f, version? }. The candidates of a question are cells of
     the verb in the file's scope; score() ranks them, best first: the same person in another tense (the book's
     traps, -bant against -bunt, -bat against -bit, first), then the same tense in the other number, then the
     same tense in another person. */
  function score(target, c, C) {
    var tt = tenseOf(target), tc = tenseOf(c), s = 0;
    if (finite(target) && finite(c)) {
      var pt = personOf(target), pc = personOf(c);
      if (pt === pc && tt !== tc) { s = 10 + ((tt === "impf" && tc === "fut") || (tt === "fut" && tc === "impf") ? 2 : 0); }
      else if (tt === tc && pc === otherNumber(pt)) { s = 8; }
      else if (tt === tc) { s = 6 - Math.abs(P.indexOf(pt) - P.indexOf(pc)) * 0.1; }
      else if (pc === otherNumber(pt)) { s = 4 + ((tt === "impf" && tc === "fut") || (tt === "fut" && tc === "impf") ? 1 : 0); }
      else { s = 3; }
      return s;
    }
    /* an order or the infinitive against a statement */
    if (!finite(target) && !finite(c)) { return 8; }
    if (!finite(target)) {
      if (tc === "pres" && personOf(c) === "3s") { return 6; }
      if (tc === "pres" && (personOf(c) === "2s" || personOf(c) === "2p")) { return target === "imp.sg" && personOf(c) === "2s" || target === "imp.pl" && personOf(c) === "2p" ? 7 : 5; }
      return tc === "pres" ? 3 : 1;
    }
    /* a statement against an order or the infinitive */
    if (tt === "pres" && (personOf(target) === "2s" && c === "imp.sg" || personOf(target) === "2p" && c === "imp.pl")) { return 5; }
    return 2;
  }
  function ranked(v, target, C, exclude) {
    var right = f(v, target), seen = {};
    seen[right] = true;
    return cells(v, C).filter(function (c) {
      if (c === target || has(exclude || [], c)) { return false; }
      var x = f(v, c);
      if (own(seen, x)) { return false; }
      seen[x] = true;
      return true;
    }).map(function (c, i) { return { c: c, s: score(target, c, C), i: i }; })
      .sort(function (a, b) { return b.s - a.s || a.i - b.i; }).map(function (x) { return x.c; });
  }
  /* The clues a question may give. Each says something true of the right answer that one or more wrong cards
     fail; out(cell) is true for a card that the clue rules out. */
  function clueCandidates(v, target, C, mode, cards, ver) {
    var list = [], d = build(v, target), tt = tenseOf(target), pt = personOf(target), tenses = TENSES.filter(function (t) { return cellFrom(v, t + ".1s") > 0 && cellFrom(v, t + ".1s") <= C; });
    if (finite(target) && tenses.length > 1) {
      var s;
      if (irr(v)) {
        /* (2.7) sum and possum have no tense sign: the letters after er- tell the tense (possum: pot- plus sum) */
        var of = isPossum(v) ? la("possum") + " is " + la("pot-") + (tt === "pres" ? " or " + la("pos-") : "") + " plus the " + TENSE[tt] + " of " + la("sum") + ": " : la("sum") + " has ";
        if (tt === "pres") { s = "The present of " + of + (isPossum(v) ? "no " + la("er-") + " in it." : "no " + la("er-") + " in its forms."); }
        else if (tt === "impf") { s = "The imperfect of " + of + la("er-") + " and then " + la("a") + " or " + la("ā") + "."; }
        else { s = "The future of " + of + la("er-") + " and then " + la("ō") + ", " + la("i") + " or " + la("u") + "."; }
      } else if (tt === "pres") { s = "The present has no tense sign: no " + sign("bā") + " and no " + sign("bi") + "."; }
      else if (tt === "impf") { s = "The imperfect has the sign " + sign("bā") + " between the stem and the ending."; }
      else {
        s = "The future has the sign " + sign("bi") + " between the stem and the ending.";
        if (pt === "1s") { s += " Before " + end("ō") + " its " + la("i") + " drops out: " + end("bō") + "."; }
        if (pt === "3p") { s += " Before " + end("nt") + " its " + la("i") + " becomes " + la("u") + ": " + end("bunt") + "."; }
      }
      if (mode === "en") { s = q(cap(en1(v, target))) + " is the " + TENSE[tt] + ". " + s; }
      list.push({ say: s, out: tt === "pres" ? function (c) { return finite(c) && tenseOf(c) !== "pres"; } : function (c) { return tenseOf(c) !== tt; } });
    }
    if (finite(target)) {
      var ps = "The ending " + end(d.end) + " is the " + PERSON[pt] + ": " + q(WHO[pt]) + ".";
      if (mode === "chart") { ps = "The empty row is the " + PERSON[pt] + ", " + q(WHO[pt]) + ": its ending is " + end(d.end) + "."; }
      list.push({ say: ps, out: function (c) { return !finite(c) || personOf(c) !== pt; } });
      var many = pt.charAt(1) === "p";
      var ns = q(cap(WHO[pt])) + (many ? " means more than one person: the form is plural." : " means one person: the form is singular.");
      list.push({ say: ns, out: function (c) { return numberOf(c) !== pt.charAt(1); } });
    } else if (target === "inf.pres") {
      list.push({ say: irr(v) ? "The infinitive is the second form of the dictionary entry." : "The infinitive ends in " + end("re") + ": " + qEnd(en1(v, target)), out: function (c) { return c !== "inf.pres"; } });
    } else if (target === "imp.sg") {
      list.push({ say: "An order to one person has no ending" + (d.over ? "." : ": it is the stem alone."), out: function (c) { return c !== "imp.sg"; } });
    } else if (target === "imp.pl") {
      list.push({ say: "An order to more than one person ends in " + end("te") + ".", out: function (c) { return c !== "imp.pl"; } });
    }
    /* last: a clue on one card, which says what that card is */
    cards.forEach(function (c) {
      var x = f(v, c), say;
      if (mode === "name") { say = "The " + cellName(c) + " is " + la(x) + "."; }
      else if (mode === "versions") { say = q(cap(cardEnglish(v, c, ver))) + " is " + la(x) + "."; }
      else { say = whatLatin(v, c); }
      list.push({ say: say, out: function (y) { return y === c; }, one: true });
    });
    return list;
  }
  /* two clues that rule out two different wrong cards; null where the cards do not allow it */
  function pickClues(cands, wrong) {
    for (var a = 0; a < cands.length; a++) {
      var outA = wrong.filter(cands[a].out);
      if (!outA.length) { continue; }
      for (var b = a + 1; b < cands.length; b++) {
        var outB = wrong.filter(cands[b].out);
        for (var i = 0; i < outA.length; i++) {
          for (var j = 0; j < outB.length; j++) {
            if (outA[i] !== outB[j]) { return [{ c: cands[a], out: outA[i] }, { c: cands[b], out: outB[j] }]; }
          }
        }
      }
    }
    return null;
  }
  function cardEnglish(v, c, version) {
    var list = versions(v, c);
    return list[Math.min(version || 0, list.length - 1)] || "";
  }

  /* ------------------------------------------------------------ questions */
  var KINDS = ["en", "name", "tense", "number", "versions", "mood", "chart"];
  function idOf(v, kind, cell) { return "v-" + v.id + "-" + kind + "-" + cell; }
  /* a small stable number from a text: the versions kind turns it into the version the prompt gives */
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) % 1000003; } return h; }
  /* a Latin card's key is its cell, never its form: a form can look like a case key (dō: dat) */
  function latinCards(list, v) { return list.map(function (c) { return { k: c, label: f(v, c), latin: true }; }); }
  function englishCard(v, c, C) {
    var o = { k: c, label: label(c, C), sub: en1(v, c) }, sh = shortLabel(c, C);
    if (sh && sh !== o.label) { o["short"] = sh; }
    return o;
  }
  /* the question's cards and clues: three wrong cards (two where only two are left) and two clues */
  function choose(v, target, C, mode, exclude, prefer, ver) {
    var pool = ranked(v, target, C, exclude);
    if (prefer) { pool = prefer(pool); }
    var size = Math.min(3, pool.length);
    if (size < 2) { return null; }
    for (var start = 0; start + size <= pool.length; start++) {
      /* the best cards first; if no two clues can rule out two of them, the last place goes to the next one */
      var pick = pool.slice(0, size - 1).concat([pool[size - 1 + start]]);
      var cl = pickClues(clueCandidates(v, target, C, mode, pick, ver), pick);
      if (cl) { return { wrong: pick, clues: cl }; }
    }
    return null;
  }
  function thatRulesOut(text) { return " That rules out " + text + "."; }
  function finish(o, v, cards, clues, outText) {
    o.clues = clues.map(function (x) { return { say: x.c.say + thatRulesOut(outText(x.out)), eliminates: cards[x.out] }; });
    return o;
  }
  function question(verb, kind, cell, chapter) {
    var v = verbOf(verb), C = readyChapter(chapter);
    if (!v || !C || !has(KINDS, kind) || !drilled(v)) { return null; }
    var inScope = cells(v, C);
    if (!inScope.length) { return null; }
    var src = null, target = cell;
    if (kind === "tense" || kind === "number") {
      var m = /^([a-z]+\.[0-9a-z]+)>([a-z]+\.[0-9a-z]+)$/.exec(String(cell));
      if (!m) { return null; }
      src = m[1]; target = m[2];
      if (!has(inScope, src) || !finite(src) || !finite(target)) { return null; }
      if (kind === "tense" && (C < 5 || personOf(src) !== personOf(target) || tenseOf(src) === tenseOf(target))) { return null; }
      if (kind === "number" && (C >= 5 || tenseOf(src) !== tenseOf(target) || personOf(target) !== otherNumber(personOf(src)))) { return null; }
    }
    if (!has(inScope, target)) { return null; }
    var right = f(v, target), id = idOf(v, kind, cell), o = null, ch, keyOf = {};
    if (kind === "en") {
      if (!finite(target)) { return null; }
      ch = choose(v, target, C, "en");
      if (!ch) { return null; }
      var hide = right === v.parts[0];
      o = { id: id, type: "choice", shuffle: true,
        prompt: hide ? "Which form means " + q(en1(v, target)) + "?" : "Which form of " + named(v) + " means " + q(en1(v, target)) + "?",
        options: latinCards([target].concat(ch.wrong), v), answer: target, why: whyForm(v, target, C), whyNot: {} };
      ch.wrong.forEach(function (c) { o.whyNot[c] = whatLatin(v, c); keyOf[c] = c; });
      return finish(o, v, keyOf, ch.clues, function (c) { return la(f(v, c)); });
    }
    if (kind === "name") {
      ch = choose(v, target, C, "name");
      if (!ch) { return null; }
      var hideN = right === v.parts[0] || right === v.parts[1];
      o = { id: id, type: "choice", shuffle: true,
        /* (2.6) the headword's own form is asked plainly: "Which form is <i>iuvō</i>?" (not "What form of iuvō is iuvō?") */
        prompt: right === v.headword ? "Which form is " + la(right) + "?" : hideN ? "What form of " + la(v.headword) + " is " + la(right) + "?" : "What form of " + named(v) + " is " + la(right) + "?",
        options: [target].concat(ch.wrong).map(function (c) { return englishCard(v, c, C); }), answer: target, why: whyForm(v, target, C), whyNot: {} };
      ch.wrong.forEach(function (c) { o.whyNot[c] = "The " + cellName(c) + " is " + la(f(v, c)) + ": " + qEnd(en1(v, c)); keyOf[c] = c; });
      return finish(o, v, keyOf, ch.clues, function (c) { return "<b>" + label(c, C) + "</b>"; });
    }
    if (kind === "tense" || kind === "number") {
      ch = choose(v, target, C, kind, [src]);
      if (!ch) { return null; }
      var from = f(v, src);
      o = { id: id, type: "choice", shuffle: true,
        prompt: kind === "tense" ? "Put " + la(from) + " into the <b>" + TENSE[tenseOf(target)] + "</b>. Keep the person and the number." :
          "Make " + la(from) + " <b>" + (personOf(target).charAt(1) === "p" ? "plural" : "singular") + "</b>. Keep the person.",
        options: latinCards([target].concat(ch.wrong), v), answer: target,
        why: (kind === "tense" ? "Same person and number, new tense: " : "Same person, other number: ") + la(from) + ", " + q(en1(v, src)) + ", becomes " + la(right) + ", " + q(en1(v, target)) + ". " + whyForm(v, target, C),
        whyNot: {} };
      ch.wrong.forEach(function (c) { o.whyNot[c] = whatLatin(v, c); keyOf[c] = c; });
      return finish(o, v, keyOf, ch.clues, function (c) { return la(f(v, c)); });
    }
    if (kind === "versions") {
      var vs = versions(v, target);
      if (!finite(target) || vs.length < 2 || beVerb(v) || noIng(v)) { return null; }
      /* the version the prompt gives and the one the right card gives, stable for a question id */
      var hgive = hash(id) % vs.length, given = 0, rightV = 1;
      if (vs.length === 3) { rightV = hgive === 2 ? 2 : 1; }
      if (vs.length === 2) { given = hgive % 2; rightV = 1 - given; }
      var VK = vs.length === 3 ? ["s", "ing", "do"] : ["was", "used"];
      var vkey = function (c, ver) {
        var n = versions(v, c).length;
        var names = n === 3 ? ["s", "ing", "do"] : n === 2 ? ["was", "used"] : ["will"];
        return c + "/" + names[Math.min(ver, n - 1)];
      };
      var prefer = function (pool) {
        /* only cells whose English (in the right card's version) is no version of the target's */
        return pool.filter(function (c) { return finite(c) && vs.indexOf(cardEnglish(v, c, rightV)) < 0; });
      };
      ch = choose(v, target, C, "versions", [], prefer, rightV);
      if (!ch) { return null; }
      o = { id: id, type: "choice", shuffle: true,
        prompt: "One way to say " + la(right) + " is " + q(vs[given]) + ". Which is another way?",
        options: [{ k: target + "/" + VK[rightV], label: vs[rightV] }].concat(ch.wrong.map(function (c) { return { k: vkey(c, rightV), label: cardEnglish(v, c, rightV) }; })),
        answer: target + "/" + VK[rightV],
        why: la(right) + " is the <b>" + cellName(target) + "</b>. The " + TENSE[tenseOf(target)] + " has " + (vs.length === 3 ? "three" : "two") + " English versions: " + q(english(v, target)) + "." + (special(v, "short-a") ? " " + doNote(v, C) : ""),
        whyNot: {} };
      ch.wrong.forEach(function (c) { var k = vkey(c, rightV); o.whyNot[k] = q(cap(cardEnglish(v, c, rightV))) + " is " + la(f(v, c)) + ", the " + cellName(c) + "."; keyOf[c] = k; });
      return finish(o, v, keyOf, ch.clues, function (c) { return q(cardEnglish(v, c, rightV)); });
    }
    if (kind === "mood") {
      if (finite(target)) { return null; }
      ch = choose(v, target, C, "mood");
      if (!ch) { return null; }
      o = { id: id, type: "choice", shuffle: true,
        prompt: target === "inf.pres" ? "Which form is the <b>infinitive</b> of " + la(v.headword) + ", " + q(en1(v, target)) + "?" :
          "Which form of " + la(v.headword) + " gives an order to " + (target === "imp.sg" ? "one person" : "more than one person") + ": " + q(en1(v, target)) + "?",
        options: latinCards([target].concat(ch.wrong), v), answer: target, why: whyForm(v, target, C), whyNot: {} };
      ch.wrong.forEach(function (c) { o.whyNot[c] = whatLatin(v, c); keyOf[c] = c; });
      return finish(o, v, keyOf, ch.clues, function (c) { return la(f(v, c)); });
    }
    if (kind === "chart") {
      if (!finite(target)) { return null; }
      var T = tenseOf(target), shown = P.map(function (p) { return T + "." + p; });
      /* a present chart never leaves the 1st person singular empty: the prompt prints it in the entry */
      if (T === "pres" && personOf(target) === "1s") { return null; }
      /* from chapter 5 a chart is of a tense new in the chapter (the imperfect, the future; chapter 6: possum's present) */
      if (C >= 5 && T === "pres" && cellFrom(v, target) !== C) { return null; }
      if (C < 5 && T !== "pres") { return null; }
      /* the cards are forms not in the chart where the verb has three of them; sum has only its infinitive,
         so its chart takes forms of the chart too */
      var outside = ranked(v, target, C, shown);
      /* a verb with no order asked (imp:no) has only its infinitive outside a present chart: no chart, so that no
         card is a form the chart already shows (sum, chapter 4's own verb, keeps its chart) */
      if (outside.length < 3 && !isSum(v)) { return null; }
      var exclude = outside.length >= 3 ? shown : [];
      var preferChart = outside.length >= 3 ? null : function (pool) {
        return pool.filter(function (c) { return !has(shown, c); }).concat(pool.filter(function (c) { return has(shown, c); }));
      };
      ch = choose(v, target, C, "chart", exclude, preferChart);
      if (!ch) { return null; }
      var title = "The <b>" + TENSE[T] + "</b> of " + la(v.headword);
      o = { id: id, type: "choice", shuffle: true,
        prompt: "Which form fills the empty row of this chart of " + named(v) + ", " + q(v.en.v) + "?",
        chart: { title: title, caption: "The " + TENSE[T] + " of " + v.headword, tense: T, verb: v.id,
          rows: P.map(function (p) { var r = { p: p, who: WHO[p], label: PERSON[p], form: f(v, T + "." + p) }; if (T + "." + p === target) { r.gap = true; } return r; }) },
        options: latinCards([target].concat(ch.wrong), v), answer: target, why: whyForm(v, target, C), whyNot: {} };
      ch.wrong.forEach(function (c) { o.whyNot[c] = whatLatin(v, c); keyOf[c] = c; });
      return finish(o, v, keyOf, ch.clues, function (c) { return la(f(v, c)); });
    }
    return null;
  }

  /* ------------------------------------------------------------ what a chapter may ask, kind by kind */
  /* the new things of a chapter: from chapter 5 the cells first taught in it (chapter 5 the imperfect and the future;
     chapter 6 sum's imperfect and future and every form of possum); before that the chapter's own verbs */
  function isNew(v, cellArg, kind, C) {
    if (C >= 5) {
      var cs = String(cellArg).split(">");
      return cs.some(function (c) { return cellFrom(v, c) === C; });
    }
    return v.chapter === C;
  }
  /* a verb with something new in chapter C (chapter 4: sum and iuvō; chapter 6: sum and possum; none in chapter 5,
     where every verb has the new tenses): it may come up as often as half the round needs */
  function newVerb(v, C) {
    if (C < 5) { return v.chapter === C; }
    return C > 5 && cells(v, C).some(function (c) { return cellFrom(v, c) === C; });
  }
  /* every question key (verb, kind, cell) a file of chapter C may make, with its weight and newness */
  function candidates(C) {
    var out = [];
    drillable(C).forEach(function (v) {
      var cs = cells(v, C);
      cs.forEach(function (c) {
        if (finite(c)) {
          out.push({ v: v, kind: "en", cell: c });
          out.push({ v: v, kind: "name", cell: c });
          if (versions(v, c).length > 1 && !beVerb(v) && !noIng(v)) { out.push({ v: v, kind: "versions", cell: c }); }
          if (C >= 5) {
            TENSES.forEach(function (t) {
              var to = t + "." + personOf(c);
              if (t !== tenseOf(c) && has(cs, to)) { out.push({ v: v, kind: "tense", cell: c + ">" + to }); }
            });
          } else {
            var to2 = tenseOf(c) + "." + otherNumber(personOf(c));
            if (has(cs, to2)) { out.push({ v: v, kind: "number", cell: c + ">" + to2 }); }
          }
          var T = tenseOf(c);
          if ((C >= 5 ? T !== "pres" || cellFrom(v, c) === C : T === "pres") && !(T === "pres" && personOf(c) === "1s")) { out.push({ v: v, kind: "chart", cell: c }); }
        } else {
          out.push({ v: v, kind: "name", cell: c });
          out.push({ v: v, kind: "mood", cell: c });
        }
      });
    });
    out.forEach(function (x) { x.id = idOf(x.v, x.kind, x.cell); x.fresh = isNew(x.v, x.cell, x.kind, C); });
    return out;
  }
  /* the kinds of a round of ten, in this order of need (the first `count` are taken when count is less) */
  function mix(C, count) {
    var base = C >= 5 ? ["chart", "en", "name", "tense", "versions", "mood", "en", "name", "tense", "en"] :
      ["chart", "en", "name", "number", "versions", "mood", "en", "name", "number", "en"];
    var out = [];
    for (var i = 0; i < count; i++) { out.push(base[i % base.length]); }
    return out;
  }

  /* ------------------------------------------------------------- the draw */
  function unit(rng) {
    var r = +rng();
    return r >= 0 && r < 1 ? r : (r >= 1 ? 1 - 1e-9 : 0);
  }
  function shuffled(list, rng) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(unit(rng) * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function weighted(list, w, rng) {
    var total = 0, i;
    for (i = 0; i < list.length; i++) { total += w[i]; }
    var r = unit(rng) * total;
    for (i = 0; i < list.length; i++) { r -= w[i]; if (r < 0) { return i; } }
    return list.length - 1;
  }
  /* how many questions of a round are on what is new in the chapter (about half, where there is something new
     and something older) */
  function freshPlan(C, count) {
    var all = candidates(C), fresh = all.some(function (x) { return x.fresh; }), old = all.some(function (x) { return !x.fresh; });
    if (fresh && !old) { return { all: true, n: count }; }
    if (!fresh) { return { all: false, n: 0 }; }
    return { all: false, n: Math.ceil(count / 2) };
  }
  function draw(chapter, count, rng) {
    var C = readyChapter(chapter);
    count = count === undefined || count === null ? COUNT : Math.floor(+count);
    if (!C || !(count > 0)) { return []; }
    rng = typeof rng === "function" ? rng : Math.random;
    var all = candidates(C), plan = freshPlan(C, count), kinds = mix(C, count);
    var canFresh = {}, canOld = {};
    all.forEach(function (x) { if (x.fresh) { canFresh[x.kind] = true; } else { canOld[x.kind] = true; } });
    /* The slots are filled in this order, the narrow kinds first (the chart, then the kinds that can ask only
       something new or only something older), so that the open kinds come last and can still make the round
       about half new; the round is shuffled at the end. */
    var ORDER = ["chart", "mood", "tense", "number", "versions", "name", "en"];
    var slots = kinds.slice().sort(function (a, b) { return ORDER.indexOf(a) - ORDER.indexOf(b); });
    var target = plan.all ? count : plan.n, freshSoFar = 0;
    /* a verb at most twice a round; the chapter's new verbs (chapter 4: sum and iuvō; chapter 6: sum and possum) as
       often as half the round needs */
    var isNewV = {}, newVerbs = 0;
    drillable(C).forEach(function (v) { if (newVerb(v, C)) { isNewV[v.id] = true; newVerbs++; } });
    var capNew = newVerbs && !plan.all ? Math.max(2, Math.ceil(plan.n / newVerbs)) : 2;
    var perVerb = {}, usedCell = {}, usedId = {}, seen = {}, out = [];
    /* the cells of a verb a question is about (its answer, and the form it starts from): a round never asks
       about the same cell of a verb twice, so no prompt prints the answer of another question of the round.
       (A chart is about its empty row; its other rows are the chart's evidence.) */
    var shows = function (x) {
      return String(x.cell).split(">").map(function (c) { return x.v.id + ":" + c; });
    };
    var pick = function (kind, fresh, capped) {
      var list = all.filter(function (x) {
        if (x.kind !== kind || x.fresh !== fresh || own(usedId, x.id) || shows(x).some(function (k) { return own(seen, k); })) { return false; }
        var capV = own(isNewV, x.v.id) ? capNew : 2;
        return !capped || (perVerb[x.v.id] || 0) < capV;
      });
      while (list.length) {
        var w = list.map(function (x) {
          var key = String(x.cell).split(">").pop();
          return (kind === "chart" && own(MODELS, x.v.id) ? 2 : 1) * Math.pow(0.5, (usedCell[key] || 0) + (perVerb[x.v.id] || 0));
        });
        var i = weighted(list, w, rng), x = list[i], qn = question(x.v, x.kind, x.cell, C);
        if (qn) { return { x: x, q: qn }; }
        list.splice(i, 1);
      }
      return null;
    };
    slots.forEach(function (kind, n) {
      var left = slots.length - n, need = target - freshSoFar, prefs;
      if (plan.all) { prefs = [true]; }
      else if (need <= 0) { prefs = [false, true]; }
      else if (need >= left) { prefs = [true, false]; }
      else { prefs = unit(rng) < need / left ? [true, false] : [false, true]; }
      prefs = prefs.filter(function (fr) { return fr ? canFresh[kind] : canOld[kind]; });
      var done = null;
      [true, false].forEach(function (capped) { prefs.forEach(function (fr) { if (!done) { done = pick(kind, fr, capped); } }); });
      if (!done) { return; }
      usedId[done.x.id] = true;
      shows(done.x).forEach(function (k) { seen[k] = true; });
      perVerb[done.x.v.id] = (perVerb[done.x.v.id] || 0) + 1;
      var key = String(done.x.cell).split(">").pop();
      usedCell[key] = (usedCell[key] || 0) + 1;
      if (done.x.fresh) { freshSoFar++; }
      out.push(done.q);
    });
    return shuffled(out, rng);
  }

  /* -------------------------------------------------------------- the file */
  function file(chapter, grade, n) {
    var C = readyChapter(chapter);
    if (!C || !has(FILES, C)) { return null; }
    var pool = drillable(C);
    if (!pool.length) { return null; }
    var total = pool.length, first = pool.reduce(function (m, x) { return Math.min(m, x.chapter); }, C);
    var every = total === table().filter(function (x) { return x.chapter <= C && x.chapter >= first; }).length;
    var span = first === C ? "chapter " + C : (C === first + 1 ? "chapters " + first + " and " + C : "chapters " + first + " to " + C);
    var g = Math.floor(+grade), before = [];
    pool.forEach(function (x) { if (x.grade < g && own(GRADE_WORDS, x.grade) && before.indexOf(GRADE_WORDS[x.grade]) < 0) { before.push(GRADE_WORDS[x.grade]); } });
    var size = COUNT, laudo = byId("ch01-laudo"), sum = byId("ch04-sum");
    var blurb, b1, b2, b3, items, heading = "";
    if (C >= 6) {
      /* (2.7) chapter 6: sum's imperfect and future (one stem, er-) and possum (pot- plus sum); the chapter's other
         new verbs (tolerō) go like a model verb of their conjugation */
      var possum = byId("ch06-possum"), others = pool.filter(function (x) { return x.chapter === C && !irr(x); }).map(function (x) {
        return la(x.headword) + " goes like " + la(x.conj === "2" ? "moneō" : "laudō");
      });
      blurb = "New: sum’s imperfect and future, and possum. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
      b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to chapter " + C + ". New in chapter " + C + ": the <b>imperfect</b> and the <b>future</b> of " + la("sum") + ", and " + la("possum") + ", " + q(en1(possum, "pres.1s")) + "." +
        (others.length ? " " + cap(joinWords(others, "and")) + "." : "");
      /* (the meanings of erat and erit are on the recap's cards, beside the bubble) */
      b2 = la("sum") + " has one stem for both new tenses: <b>er-</b>. An <b>a</b> after it is the imperfect (" + la(f(sum, "impf.3s")) + "); <b>ō</b>, <b>i</b> or <b>u</b> is the future (" + la(f(sum, "fut.3s")) + "). " +
        la("possum") + " is <b>pot-</b> plus " + la("sum") + ": " + ["pres.3s", "impf.3s", "fut.3s"].map(function (c) { return la(f(possum, c)); }).join(", ") + ".";
      b3 = cap(numWord(size)) + " questions at a time, about half on the new forms, and one chart with an empty row to fill. If one gets tricky, the charts of " + la("sum") + " and " + la("possum") + " are in your <b>Notebook</b>.";
      /* (the recap holds sum's two new tenses: a third card, for possum, would not fit beside the bubble on a small
         phone; possum is in the bubble, pot- plus sum, and in its chart in the Notebook) */
      heading = "Two new tenses of " + la("sum");
      items = [
        { sign: "", stem: "er-", tense: "imperfect of <i>sum</i>", example: f(sum, "impf.3s"), meaning: en1(sum, "impf.3s"), endings: P.map(function (p) { return f(sum, "impf." + p); }).join(", ") },
        { sign: "", stem: "er-", tense: "future of <i>sum</i>", example: f(sum, "fut.3s"), meaning: en1(sum, "fut.3s"), endings: P.map(function (p) { return f(sum, "fut." + p); }).join(", ") }
      ];
    } else if (C >= 5) {
      blurb = "New: the imperfect and the future. " + cap(String(every ? "all " + total : total)) + " verbs of " + span + ", " + numWord(size) + " at a time.";
      b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to chapter " + C + ". New in chapter " + C + ": the <b>imperfect</b> and the <b>future</b>.";
      b2 = "Find the tense sign. " + sign("bā") + " is the imperfect: " + la(f(laudo, "impf.1s")) + ", " + q(en1(laudo, "impf.1s")) + ". " + sign("bi") + " is the future: " + la(f(laudo, "fut.2s")) + ", " + q(en1(laudo, "fut.2s")) + ". " + la(f(laudo, "fut.1s")) + " and " + la(f(laudo, "fut.3p")) + " are future too.";
      b3 = cap(numWord(size)) + " questions at a time, about half on the new tenses, and one chart with an empty row to fill. If one gets tricky, the charts are in your <b>Notebook</b>.";
      items = [
        { sign: "-bā-", tense: "imperfect", example: f(laudo, "impf.1s"), meaning: en1(laudo, "impf.1s"), endings: "-bam, -bās, -bat, -bāmus, -bātis, -bant" },
        { sign: "-bi-", tense: "future", example: f(laudo, "fut.2s"), meaning: en1(laudo, "fut.2s"), endings: "-bō, -bis, -bit, -bimus, -bitis, -bunt" }
      ];
    } else if (C === 4) {
      blurb = (every ? "All " + total : String(total)) + " verbs of " + span + ", with sum, " + numWord(size) + " at a time.";
      var newOnes = pool.filter(function (x) { return x.chapter === C; }).map(function (x) { return la(x.headword); });
      b1 = "This is a lineup of the verbs so far: " + total + " of them, from chapter " + first + " to chapter " + C + ". New in chapter " + C + ": " + la("sum") + ", " + q(en1(sum, "pres.1s")) + ".";
      b2 = la("sum") + " is irregular. Learn its six forms as words: " + P.map(function (p) { return la(f(sum, "pres." + p)); }).join(", ") + ".";
      b3 = cap(numWord(size)) + " questions at a time, about half on " + joinWords(newOnes, "and") + ". If one gets tricky, the charts are in your <b>Notebook</b>.";
      items = [{ sign: "", tense: "present of <i>sum</i>", example: f(sum, "pres.1p"), meaning: en1(sum, "pres.1p"), endings: P.map(function (p) { return f(sum, "pres." + p); }).join(", ") }];
    } else {
      blurb = "The present of " + (every ? "all " + total : total) + " verbs of " + span + ", " + numWord(size) + " at a time.";
      b1 = "This is a lineup of the verbs of " + span + ": " + total + " of them. Every one is in the <b>present</b>.";
      b2 = "The ending tells who does it. " + end("ō") + " is " + q("I") + ", " + end("s") + " is " + q("you (sg.)") + ", " + end("t") + " is " + q("he / she / it") + ". " +
        end("mus") + ", " + end("tis") + " and " + end("nt") + " are " + q("we") + ", " + q("you (pl.)") + " and " + q("they") + ".";
      b3 = cap(numWord(size)) + " questions at a time, with one chart to fill. If one gets tricky, the charts of " + la("laudō") + " and " + la("moneō") + " are in your <b>Notebook</b>.";
      items = [{ sign: "", tense: "present", example: f(laudo, "pres.3p"), meaning: en1(laudo, "pres.3p"), endings: "-ō, -s, -t, -mus, -tis, -nt" }];
    }
    var nn = Math.floor(+n);
    return {
      id: "c" + C + "-verbs",
      n: nn >= 1 ? nn : 1,
      title: "Every verb",
      blurb: blurb,
      briefing: [
        { mood: "search", say: b1 + (before.length ? " The verbs of " + joinWords(before, "and") + " grade are here too." : "") },
        { mood: "point", say: b2, show: "recap" },
        { mood: "wave", say: b3, point: "notebook" }
      ],
      /* heading (2.7, chapter 6): the recap's own heading, where its cards are not tense signs */
      recap: heading ? { kind: "signs", heading: heading, items: items } : { kind: "signs", items: items },
      questions: [],
      verbDrill: { chapter: C, count: COUNT }
    };
  }

  /* ------------------------------------------------------------ the Notebook */
  function tableOf(verb, chapter) {
    var v = verbOf(verb), C = readyChapter(chapter) || LAST;
    if (!v) { return null; }
    var cs = cells(v, C), tenses = TENSES.filter(function (t) { return has(cs, t + ".1s"); });
    return {
      id: v.id, word: v.headword, entry: v.entry, meaning: v.meaning, gloss: v.gloss,
      tenses: tenses.map(function (t) {
        return { key: t, name: TENSE[t], rows: P.map(function (p) { var c = t + "." + p; return { p: p, who: WHO[p], label: PERSON[p], form: f(v, c), en: english(v, c) }; }) };
      }),
      imp: has(cs, "imp.sg") ? { sg: f(v, "imp.sg"), pl: f(v, "imp.pl"), en: en1(v, "imp.sg") } : null,
      inf: has(cs, "inf.pres") ? { form: f(v, "inf.pres"), en: en1(v, "inf.pres") } : null,
      lines: special(v, "short-a") ? ["<i>" + v.headword + "</i> has a short a: " + ["inf.pres", "pres.1p"].concat(C >= 5 ? ["impf.1s", "fut.1s"] : []).map(function (c) { return "<i>" + f(v, c) + "</i>"; }).join(", ") + "."] : []
    };
  }
  function groups(chapterMax) {
    var C = chapterMax === undefined || chapterMax === null ? Infinity : +chapterMax, out = [], byCh = {};
    table().forEach(function (x) {
      if (!(x.chapter <= C)) { return; }
      if (!own(byCh, x.chapter)) { byCh[x.chapter] = { chapter: x.chapter, verbs: [] }; out.push(byCh[x.chapter]); }
      byCh[x.chapter].verbs.push({ id: x.id, word: x.headword, entry: x.entry, meaning: x.meaning, drill: drilled(x) && cells(x, readyChapter(Math.min(C, LAST)) || LAST).length > 0 });
    });
    return out.sort(function (a, b) { return b.chapter - a.chapter; });
  }

  root.CD_VERB_DRILL = {
    version: 1,
    verbs: verbs,
    cells: cells,
    form: form,
    english: english,
    versions: versions,
    question: question,
    draw: draw,
    file: file,
    table: tableOf,
    groups: groups,
    label: label,
    ready: READY.slice(),
    files: FILES.slice(),
    kinds: KINDS.slice()
  };
})(typeof window !== "undefined" ? window : this);
