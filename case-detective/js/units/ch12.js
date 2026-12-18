/*!
 * Case Detective: the case files of Wheelock's chapter 12 (7th grade, Latin IB), unit "12" (2.15).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["12"] and has no other effect. The game loads it when a
 * player's casebook opens chapter 12 (js/courses.js lists it, with its add-ons js/units/ch12t.js and ch12l.js).
 *
 * Strings named say / right / wrong / why / prompt / translation / hook / en (of the word list) / title (of
 * the unit, of a word-list group and of a question's chart), and the texts in whyNot, may contain the inline
 * tags <b>, <i> and <u> only. Everything else is plain text: file titles and blurbs, the method, recap items,
 * option labels and subs, a word's g and tag, a word-list note, a chart row.
 *
 * Shape: the unit shape of js/units/ch10.js. Everything not listed there is as in CD_DATA (see the header of
 * js/data.js):
 *
 * CD_UNITS["12"] = {
 *   chapter: 12, grade: 7, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   jobs:     { pred }   the predicate nominative, exactly as js/units/ch04.js and ch10.js define it
 *   method:   [{ title, text }] x3,
 *   (no charts of its own: the Notebook's charts of the perfect system and the synopsis are the game's, in
 *   js/charts-cd.js; a beat of most files points there)
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c12-third       1  the third principal part; the perfect stem (laudāv-, monu-); the perfect's six endings on
 *                        a plain stem (laudāvī, monuī, audīvī)
 *     c12-perfect     2  stems to learn (ēgī, cēpī, vīdī, dūxī, dedī, scrīpsī, vīcī, vēnī); sum and possum (fuit,
 *                        potuī); venit / vēnit by the long mark; one question with a chart (the perfect of capiō)
 *     c12-meaning     3  the perfect against the imperfect: "called, has called, did call" against "was calling,
 *                        used to call"
 *     c12-pluperfect  4  the pluperfect, -erā-: "had praised"; against the imperfect and the perfect; the two
 *                        systems; one question with a chart (the pluperfect of dūcō)
 *     c12-futperf     5  the future perfect, -erō, -eri-, -erint: "will have praised"; against the future and the
 *                        pluperfect; the three look-alikes of "they"; one question with a chart (videō)
 *     c12-parts       6  the third parts to learn: the entry of a form (cecidit, cadō), look-alike thirds (vīcī,
 *                        vīxī, vīdī; dīxī, dūxī, didicī, docuī; mīsī, mānsī, monuī), dedī and iūvī, fuī and potuī
 *     c12-words       7  pater, māter, Caesar, adulēscēns, medicus and medica, annus, Asia, prīncipium, acerbus,
 *                        prō with the ablative, diū and nūper, āmittō; the third parts of creō, cadō and āmittō
 *     c12-final       8  the chapter mixed; three synopsis charts (one person through six tenses, one row empty)
 *   ]
 * }
 * Each file but c12-words names the Notebook chart of its rounds (notebook: "<chart id>", 2.14).
 * "Say It in English" (c12-say, file 9, add-on "12t") and "Say It in Latin" (c12-lat, file 10, add-on "12l")
 * come after these; then the "Every noun" (c12-nouns) and "Every verb" (c12-verbs) files, which the game makes.
 *
 * Words: chapters 1 to 12 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter, and every word-list entry is its full dictionary entry. Every Latin card and every Latin word of a
 * text is a real form of a word of chapters 1 to 12, macrons as the book prints them; only a card that shows a
 * stem (laudāv-, with its hyphen) may be a piece and not a word. Verbs: the six tenses of the indicative active,
 * the imperative and the infinitive; the perfect, pluperfect and future perfect built from the third part as the
 * book builds them (the third part without -ī, and the endings), each cell the first form of Row the Endings'
 * chart (laudāvērunt, never laudāvēre here). A fourth principal part only inside a dictionary entry or as one of
 * its parts (laudātum). audeō and salveō have no forms of the three new tenses.
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A card that names a case
 * has the key of the case. A card that names a tense has the key of the tense: pres, impf, fut, and from this
 * chapter perf, plup, futp ("Perfect", "Pluperfect", "Future perfect": the drill's keys). A card that names a
 * person, number and tense, or gives the English of one form, has the key of that cell ("perf.3s": the cell
 * keys of js/verbdrill.js).
 * A verb that is itself the question (VT below) shows its dictionary meaning only on a tap ("be"), so the tap
 * never tells the tense or the person; its tag, shown after the answer, names the tense.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js. A noun's g is the English of its own form where the
 * entry's would mislead (patris "of the father", mātrī "to mother"). Tags: "describes X", "says what X is /
 * has been / had been", "infinitive", "after X" (a noun after ad, in, ex, prō), and the tense of a verb that is
 * the question.
 * A question's chart (c12-perf-3, c12-plup-8, c12-futp-8): the shape of the Every verb file's chart questions
 * (js/verbdrill.js): one row empty (gap: true), and its form is the right card. A synopsis chart (c12-fin-1,
 * c12-fin-2, c12-fin-3; 2.15): { title, synopsis: <the person, "3s">, rows } with six rows in the book's order,
 * pres, fut, impf, perf, futp, plup, each { p: <the tense key>, who: <the tense's name>, label, form }, one of
 * them empty (gap: true).
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* the meaning of each noun and describing word: shown when a word is tapped, so it never tells the case (a
     form may carry its own English where the entry's would mislead, see the head of this file) */
  var LEX = {
    "adulēscēns": "young man, young woman", "ager": "field, farm", "agricola": "farmer", "amīcus": "friend",
    "amor": "love", "annus": "year", "Asia": "Asia", "Caesar": "Caesar", "carmen": "song, poem",
    "cōnsul": "consul", "discipulus": "student, pupil", "dōnum": "gift", "fāma": "rumor, report; fame",
    "liber": "book", "litterae": "a letter (that is sent), literature", "magister": "teacher", "māter": "mother",
    "medicus": "doctor", "nauta": "sailor", "nōmen": "name", "officium": "duty, service", "pater": "father",
    "patientia": "patience", "patria": "country, fatherland", "pecūnia": "money", "perīculum": "danger",
    "poēta": "poet", "porta": "gate", "prīncipium": "beginning", "puella": "girl", "puer": "boy",
    "rēgīna": "queen", "remedium": "cure, remedy", "rosa": "rose", "timor": "fear", "verbum": "word",
    "vēritās": "truth", "via": "road, way",
    "acerbus": "harsh, bitter", "bonus": "good, kind", "hic": "this", "meus": "my", "multus": "much, many",
    "novus": "new, strange", "paucī": "few, a few", "tuus": "your", "vester": "your (of more than one)",
    "ego": "I"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun or describing word, with the meaning of its entry */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** a form with the English of this form ("of the father", "us") */
  function nf(form, role, lemma, gloss, extra) { return ext({ w: form, r: role, lemma: lemma, g: gloss }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** an infinitive, with its meaning (“to come”) and its tag */
  function INF(form, lemma, gloss) { return { w: form, r: "verb", lemma: lemma, g: gloss, tag: "infinitive" }; }
  /** the verb that is the question: its dictionary meaning only, and its tense as the tag after the answer */
  function VT(form, lemma, meaning, tense) { return { w: form, r: "verb", lemma: lemma, g: meaning, t: true, tag: tense }; }
  /** a word without a case of its own to find (an adverb, a little word, "not") */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }
  /** a describing word: its label names the noun it goes with */
  function A(word, noun) { word.tag = "describes " + noun; return word; }
  /** a predicate nominative: its label names the subject and the verb (“says what Caesar has been”) */
  function PR(word, subject, be) { word.tag = "says what " + subject + " " + be; return word; }
  /** after a little word that takes a case (“after prō”) */
  function AFTER(word, little) { word.tag = "after " + little; return word; }
  function cap(s, capital) { return capital ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function AD() { return x("ad", "ad", "to, up to, near to"); }
  function IN(capital) { return x(cap("in", capital), "in", "in, on"); }
  function EX() { return x("ex", "ex", "out of, from"); }
  /** prō with the ablative (chapter 12) */
  function PRO(capital) { return x(cap("prō", capital), "prō", "for, on behalf of; in front of"); }
  function CRAS(capital) { return x(cap("crās", capital), "crās", "tomorrow"); }
  function HERI(capital) { return x(cap("heri", capital), "heri", "yesterday"); }
  function DIU() { return x("diū", "diū", "for a long time"); }
  function BENE() { return x("bene", "bene", "well"); }
  function NON() { return x("nōn", "nōn", "not"); }

  /* ------------------------------------------------------------------- jobs */
  /* the predicate nominative of chapter 4 (js/units/ch04.js), the same in every field */
  var JOBS = {
    pred: { key: "pred", name: "Predicate nominative", abbr: "Pred. nom.", question: "The subject is what?",
            job: "with sum, it says what the subject is; it is nominative, like the subject", tag: "says what the subject is",
            hook: "<i>Sum</i> works like an equals sign: <i>Vir est agricola</i>, the man = a farmer. Both sides are <b>nominative</b>. A describing word can stand there too: <i>Vir est bonus</i>.",
            of: "nom" }
  };

  /* ---------------------------------------------------------------- options */
  var CASE_NAME = { nom: "Nominative", gen: "Genitive", dat: "Dative", acc: "Accusative", abl: "Ablative", voc: "Vocative", pred: "Nominative" };
  /* the case alone: which case does prō take? */
  function cases(keys) { return keys.map(function (k) { return { k: k, label: CASE_NAME[k] }; }); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* the six tenses (2.15: perf, plup, futp, the drill's keys). A tense question shows three or four of them:
     keys, the tenses to show in their order; en: { key: the English of the verb asked } */
  var TENSE = { pres: "Present", impf: "Imperfect", fut: "Future", perf: "Perfect", plup: "Pluperfect", futp: "Future perfect" };
  function tenses(keys, en) { return keys.map(function (k) { return { k: k, label: TENSE[k], sub: en[k] }; }); }
  /* a cell: "perf.3s" -> "3rd singular, perfect" (the person, the number and the tense, short enough for a card) */
  var PERSON = { "1": "1st", "2": "2nd", "3": "3rd" }, NUMBER = { s: "singular", p: "plural" };
  var TENSE_LOW = { pres: "present", impf: "imperfect", fut: "future", perf: "perfect", plup: "pluperfect", futp: "future perfect" };
  function cellName(key) { var t = key.split("."); return PERSON[t[1].charAt(0)] + " " + NUMBER[t[1].charAt(1)] + ", " + TENSE_LOW[t[0]]; }
  /** cards that name the person, number and tense of a form; list: [[cell, its English], ...] */
  function cells(list) { return list.map(function (p) { return { k: p[0], label: cellName(p[0]), sub: p[1] }; }); }
  /** cards that give the English of a form; list: [[cell, English], ...] */
  function meanings(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  /* a chart of one verb in one tense, one row empty (the Every verb file's chart questions); extra: its caption (the
     title as plain text), its tense and the verb's id in js/verbs.js */
  var WHO = { "1s": "I", "2s": "you (sg.)", "3s": "he / she / it", "1p": "we", "2p": "you (pl.)", "3p": "they" };
  var ROW = { "1s": "1st person singular", "2s": "2nd person singular", "3s": "3rd person singular", "1p": "1st person plural", "2p": "2nd person plural", "3p": "3rd person plural" };
  function chart(title, list, gap, extra) {
    return ext({ title: title, rows: ["1s", "2s", "3s", "1p", "2p", "3p"].map(function (p, i) {
      var r = { p: p, who: WHO[p], label: ROW[p], form: list[i] };
      if (p === gap) { r.gap = true; }
      return r;
    }) }, extra);
  }
  /* (2.15) a synopsis: one person of one verb through the six tenses in the book's order (present, future,
     imperfect, perfect, future perfect, pluperfect), one row empty; list: the six forms in that order; person:
     "3s", "1p" ...; extra: its caption and the verb's id in js/verbs.js */
  var SYN = ["pres", "fut", "impf", "perf", "futp", "plup"];
  function synopsis(title, person, list, gap, extra) {
    return ext({ title: title, synopsis: person, rows: SYN.map(function (k, i) {
      var r = { p: k, who: TENSE_LOW[k], label: TENSE_LOW[k] + " tense", form: list[i] };
      if (k === gap) { r.gap = true; }
      return r;
    }) }, extra);
  }
  var FORM_PROMPT = "What is the highlighted verb?";
  var CASE_PROMPT = "What case is the highlighted word?";
  var GAP_PROMPT = " Which form fills the gap?";

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c12-third", n: 1, title: "The Third Part: laudāvī", notebook: "c12-laudo",
      blurb: "A verb’s third part tells what is done: laudāvī, I praised.",
      briefing: [
        { mood: "wave",
          say: "Until now your verbs told what is happening, what was going on, and what will happen. Chapter 12 brings what is <b>done</b>." },
        { mood: "point",
          say: "A verb’s entry has four parts: <i>laudō, laudāre, laudāvī, laudātum</i>. The third, <i>laudāvī</i>, means “I praised” or “I have praised”." },
        { mood: "think", show: "recap",
          say: "Take off its <b>-ī</b>: <i>laudāv-</i> is the perfect stem. On it go <b>-ī, -istī, -it, -imus, -istis, -ērunt</b>." },
        { mood: "point", point: "notebook", chart: "c12-laudo",
          say: "Every verb takes these same endings on the stem of its third part. The chart is in your <b>Notebook</b>." },
        { mood: "search", say: "Let’s find out what was done, Detective." }
      ],
      recap: {
        kind: "endings",
        items: [
          /* (six fingerprints are six rows: each keeps to two lines, the ending and the form with its English;
             the hook is the same for all six, so the game says it once under the rows) */
          { ending: "-ī", k: "verb", number: "perfect", example: "laudāvī", meaning: "I praised", hook: "All on the stem laudāv-." },
          { ending: "-istī", k: "verb", number: "perfect", example: "laudāvistī", meaning: "you (sg.) praised", hook: "All on the stem laudāv-." },
          { ending: "-it", k: "verb", number: "perfect", example: "laudāvit", meaning: "he / she / it praised", hook: "All on the stem laudāv-." },
          { ending: "-imus", k: "verb", number: "perfect", example: "laudāvimus", meaning: "we praised", hook: "All on the stem laudāv-." },
          { ending: "-istis", k: "verb", number: "perfect", example: "laudāvistis", meaning: "you (pl.) praised", hook: "All on the stem laudāv-." },
          { ending: "-ērunt", k: "verb", number: "perfect", example: "laudāvērunt", meaning: "they praised", hook: "All on the stem laudāv-." }
        ]
      },
      questions: [
        { id: "c12-third-1", type: "choice", shuffle: true,
          prompt: "<i>laudō, laudāre, laudāvī, laudātum</i>: which part means “I praised”?",
          options: forms(["laudāvī", "laudō", "laudāre", "laudātum"]), answer: "laudāvī",
          whyNot: {
            "laudō": "<i>Laudō</i>, the first part, is the present, “I praise”: now. “I praised” is done.",
            "laudāre": "<i>Laudāre</i>, the second part, is the infinitive, “to praise”. It says no “I”, and nothing is done.",
            "laudātum": "<i>Laudātum</i>, the fourth part, waits for a later chapter. “I praised” is an “I” form, in <b>-ī</b>."
          },
          clues: [
            { say: "The first part says “I praise”: now.", eliminates: "laudō" },
            { say: "The second part is the infinitive, “to praise”.", eliminates: "laudāre" }
          ],
          why: "In a verb’s entry the third part is the perfect’s “I” form: <b>laudāvī</b>, “I praised, I have praised”. Its stem, <i>laudāv-</i>, makes every form of the perfect." },
        { id: "c12-third-2", type: "choice", shuffle: true,
          prompt: "<i>laudāvī</i>: take off <b>-ī</b>. What is the perfect stem?",
          options: forms(["laudāv-", "laudā-", "laud-", "laudāvī-"]), answer: "laudāv-",
          whyNot: {
            "laudā-": "<i>Laudā-</i> is the present stem, from <i>laudāre</i>. The perfect stem keeps the <b>v</b>.",
            "laud-": "<i>Laud-</i> takes off too much: the <b>ā</b> and the <b>v</b> are gone too. Take off only the <b>-ī</b>.",
            "laudāvī-": "<i>Laudāvī-</i> still has its <b>-ī</b>: nothing is taken off. The endings come after the <b>v</b>: <i>laudāvit</i>."
          },
          clues: [
            { say: "The perfect stem comes from <i>laudāvī</i>, so it keeps the <b>v</b>.", eliminates: "laudā-" },
            { say: "Take off the <b>-ī</b>, and nothing more.", eliminates: "laud-" }
          ],
          why: "Take off the third part’s <b>-ī</b>, and only that: <b>laudāv-</b>, the perfect stem of <i>laudāvit</i> and <i>laudāvimus</i>. The present stem, <i>laudā-</i>, comes from <i>laudāre</i>." },
        { id: "c12-third-3", type: "choice", shuffle: true,
          prompt: "<i>moneō, monēre, monuī, monitum</i>: what is the perfect stem?",
          options: forms(["monu-", "monē-", "mon-", "monit-"]), answer: "monu-",
          whyNot: {
            "monē-": "<i>Monē-</i> is the present stem, from <i>monēre</i>. The perfect stem comes from the third part, <i>monuī</i>.",
            "mon-": "That takes off too much. <i>Monuī</i> without <b>-ī</b> keeps its <b>u</b>.",
            "monit-": "<i>Monit-</i> comes from the fourth part. The perfect stem comes from the third, <i>monuī</i>."
          },
          clues: [
            { say: "The perfect stem comes from the third part, <i>monuī</i>.", eliminates: "monit-" },
            { say: "Take off only the <b>-ī</b>: the <b>u</b> stays.", eliminates: "mon-" }
          ],
          why: "Take the third part, <i>monuī</i>, and take off its <b>-ī</b>: <b>monu-</b>, as in <i>monuit</i>, “he / she / it warned”. Every perfect stem is the third part without <b>-ī</b>." },
        { id: "c12-third-4", type: "choice", shuffle: true,
          prompt: "Which form means “I heard” or “I have heard”?",
          options: forms(["audīvī", "audiō", "audiam", "audiēbam"]), answer: "audīvī",
          whyNot: {
            "audiō": "<i>Audiō</i>, with <b>-iō</b>, is the present, “I hear”: now. “Heard” is done.",
            "audiam": "<i>Audiam</i>, with <b>-iam</b>, is the future, “I will hear”: not done yet. “Heard” is done.",
            "audiēbam": "<i>Audiēbam</i> ends in <b>-iēbam</b>: the imperfect, “I was hearing”, going on. “Heard” is done."
          },
          clues: [
            { say: "“Heard” is done: not the present, “I hear”.", eliminates: "audiō" },
            { say: "<b>-iēbā-</b> is “was hearing”, not “heard”.", eliminates: "audiēbam" }
          ],
          why: "“Heard” is done: look for the third part of <i>audiō, audīre, audīvī, audītum</i>. The third part is the perfect’s “I”: <b>audīvī</b>, “I heard, I have heard”." },
        { id: "c12-third-5", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>praised</u> my poem.”" + GAP_PROMPT,
          words: [n("Carmen", "acc", "carmen"), A(n("meum", "acc", "meus"), "Carmen"), T(P(v("laudāvistī", "laudō", "you (sg.) praised"), "."))],
          translation: "You <b>praised</b> my poem.",
          options: forms(["laudāvistī", "laudāvistis", "laudāvit", "laudās"]), answer: "laudāvistī",
          whyNot: {
            "laudāvistis": "<i>Laudāvistis</i> ends in <b>-istis</b>: “you (pl.) praised”, more than one. The prompt says “you (sg.)”.",
            "laudāvit": "<i>Laudāvit</i> ends in <b>-it</b>: “he / she / it praised”. Here one person is spoken to: “you (sg.)”.",
            "laudās": "<i>Laudās</i>, with <b>-ās</b> and no <b>v</b>, is the present, “you (sg.) praise”: now. “Praised” is done."
          },
          clues: [
            { say: "One person: <b>-istī</b>, not <b>-istis</b>.", eliminates: "laudāvistis" },
            { say: "“Praised” is done: the perfect stem <i>laudāv-</i>.", eliminates: "laudās" }
          ],
          why: "Find who: “you (sg.)”, one person. In the perfect that is <b>-istī</b> on the stem: <i>laudāv-</i> + <b>-istī</b>, <b>laudāvistī</b>. <b>-istis</b> is more than one." },
        { id: "c12-third-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher <u>warned</u> the boys.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), n("puerōs", "acc", "puer"), T(P(v("monuit", "moneō", "warned"), "."))],
          translation: "The teacher <b>warned</b> the boys.",
          options: forms(["monuit", "monet", "monēbat", "monuērunt"]), answer: "monuit",
          whyNot: {
            "monet": "<i>Monet</i>, with <b>-et</b> and no <b>u</b>, is the present, “he / she / it warns”. “Warned” is done.",
            "monēbat": "<i>Monēbat</i> ends in <b>-ēbat</b>: the imperfect, “he / she / it was warning”, going on. “Warned” is done.",
            "monuērunt": "<i>Monuērunt</i> ends in <b>-ērunt</b>: “they warned”. The teacher is one person: <b>-it</b>."
          },
          clues: [
            { say: "<b>-bā-</b> is “was warning”, not “warned”.", eliminates: "monēbat" },
            { say: "One teacher: <b>-it</b>, not <b>-ērunt</b>.", eliminates: "monuērunt" }
          ],
          why: "Ask who warned: one teacher, “he / she / it”. In the perfect that is <b>-it</b> on the stem of <i>monuī</i>: <b>monuit</b>, “he / she / it warned”." },
        { id: "c12-third-7", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>have called</u> the doctor.”" + GAP_PROMPT,
          words: [n("Medicum", "acc", "medicus"), T(P(v("vocāvimus", "vocō", "we have called"), "."))],
          translation: "We <b>have called</b> the doctor.",
          options: forms(["vocāvimus", "vocāmus", "vocābimus", "vocāvistis"]), answer: "vocāvimus",
          whyNot: {
            "vocāmus": "<i>Vocāmus</i>, with <b>-āmus</b> and no <b>v</b>, is the present, “we call”. “Have called” is done.",
            "vocābimus": "<i>Vocābimus</i> has <b>-bi-</b>: the future, “we will call”. “Have called” is done already.",
            "vocāvistis": "<i>Vocāvistis</i> ends in <b>-istis</b>: “you (pl.) have called”. The English says “we”: <b>-imus</b>."
          },
          clues: [
            { say: "“Have called” is done: the stem <i>vocāv-</i>.", eliminates: "vocāmus" },
            { say: "“We”: <b>-imus</b>.", eliminates: "vocāvistis" }
          ],
          why: "“Have called” is done: the perfect, on the stem <i>vocāv-</i>. Its “we” is <b>-imus</b>: <b>vocāvimus</b>, “we called” or “we have called”." },
        { id: "c12-third-8", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) <u>heard</u> the truth.”" + GAP_PROMPT,
          words: [n("Vēritātem", "acc", "vēritās"), T(P(v("audīvistis", "audiō", "you (pl.) heard"), "."))],
          translation: "You <b>heard</b> the truth.",
          options: forms(["audīvistis", "audīvistī", "audītis", "audīvimus"]), answer: "audīvistis",
          whyNot: {
            "audīvistī": "<i>Audīvistī</i> ends in <b>-istī</b>: “you (sg.) heard”, one person. The prompt says “you (pl.)”.",
            "audītis": "<i>Audītis</i>, with <b>-ītis</b> and no <b>v</b>, is the present, “you (pl.) hear”. “Heard” is done.",
            "audīvimus": "<i>Audīvimus</i> ends in <b>-imus</b>: “we heard”. The prompt says “you (pl.)”: <b>-istis</b>."
          },
          clues: [
            { say: "More than one person: <b>-istis</b>, not <b>-istī</b>.", eliminates: "audīvistī" },
            { say: "“Heard” is done: the stem <i>audīv-</i>.", eliminates: "audītis" }
          ],
          why: "Find who: “you (pl.)”, more than one. In the perfect that is <b>-istis</b>; <b>-istī</b> is one. <i>audīv-</i> + <b>-istis</b>: <b>audīvistis</b>, “you (pl.) heard”." },
        { id: "c12-third-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The girls <u>saved</u> the roses.”" + GAP_PROMPT,
          words: [n("Puellae", "nom", "puella"), n("rosās", "acc", "rosa"), T(P(v("servāvērunt", "servō", "saved"), "."))],
          translation: "The girls <b>saved</b> the roses.",
          options: forms(["servāvērunt", "servāvit", "servant", "servābunt"]), answer: "servāvērunt",
          whyNot: {
            "servāvit": "<i>Servāvit</i> ends in <b>-it</b>: “he / she / it saved”, one person. <i>Puellae</i> is more than one girl.",
            "servant": "<i>Servant</i>, with <b>-ant</b> and no <b>v</b>, is the present, “they save”. “Saved” is done.",
            "servābunt": "<i>Servābunt</i> has <b>-bu-</b>: the future, “they will save”. “Saved” is done."
          },
          clues: [
            { say: "More than one girl: <b>-ērunt</b>.", eliminates: "servāvit" },
            { say: "“Saved” is done: the stem <i>servāv-</i>.", eliminates: "servant" }
          ],
          why: "Ask who saved: <i>puellae</i>, “they”. In the perfect “they” is <b>-ērunt</b>: <i>servāv-</i> + <b>-ērunt</b>, <b>servāvērunt</b>, “they saved”." },
        { id: "c12-third-10", type: "sentence", shuffle: true, prompt: FORM_PROMPT,
          words: [n("Poēta", "nom", "poēta"), n("carmen", "acc", "carmen"), A(n("novum", "acc", "novus"), "carmen"), P(VT("creāvit", "creō", "create", "perfect"), ".")],
          translation: "The poet <b>created</b> a new poem.",
          options: cells([["perf.3s", "he / she / it created"], ["pres.3s", "he / she / it creates"], ["impf.3s", "he / she / it was creating"], ["fut.3s", "he / she / it will create"]]), answer: "perf.3s",
          whyNot: {
            "pres.3s": "The present would be <i>creat</i>, with no <b>v</b>. <i>Creāvit</i> has the <b>v</b> of <i>creāvī</i>.",
            "impf.3s": "The imperfect would be <i>creābat</i>, with <b>-bat</b>. <i>Creāvit</i> has a <b>v</b> instead, from <i>creāvī</i>.",
            "fut.3s": "The future would be <i>creābit</i>, with <b>-bit</b>. <i>Creāvit</i> is built on <i>creāv-</i>, from <i>creāvī</i>."
          },
          clues: [
            { say: "<i>Creāv-</i> is the stem of the third part, <i>creāvī</i>.", eliminates: "pres.3s" },
            { say: "Is there <b>-bā-</b> in <i>creāvit</i>?", eliminates: "impf.3s" }
          ],
          why: "Find the stem: <i>creāv-</i>, from the third part <i>creāvī</i>. On it <b>-it</b> is the perfect’s “he / she / it”: <b>3rd singular, perfect</b>, “created”." }
      ]
    },

    /* ============================ FILE 2 ============================ */
    {
      id: "c12-perfect", n: 2, title: "Done! ēgī, cēpī, vēnī", notebook: "c12-ago",
      blurb: "The endings stay. The stem can change: agō, ēgī.",
      briefing: [
        { mood: "wave",
          say: "The six endings never change. The stem can." },
        { mood: "point",
          say: "<i>agō</i> gives <i>ēgī</i>, <i>capiō</i> gives <i>cēpī</i>, <i>videō</i> gives <i>vīdī</i>, <i>dūcō</i> gives <i>dūxī</i>: the entry’s third part tells you." },
        { mood: "think", show: "recap",
          say: "Present and perfect can both end in <i>-it</i>. Sometimes only a long mark tells them apart: <i>venit</i>, “comes”; <i>vēnit</i>, “came”; <i>fugit</i>, “flees”; <i>fūgit</i>, “fled”." },
        { mood: "point", point: "notebook", chart: "c12-ago",
          say: "<i>Sum</i> and <i>possum</i> play by the same rule: <i>fuī</i>, <i>potuī</i>, then the same endings. The chart of <i>agō</i> is in your <b>Notebook</b>." },
        { mood: "search", say: "Let’s see what was done, Detective." }
      ],
      recap: {
        kind: "suspects",
        items: [
          { k: "perf.3s", label: "3rd singular, perfect", meaning: "he / she / it came", text: "vēnit: a long ē (venit: comes)" },
          { k: "perf.3s", label: "3rd singular, perfect", meaning: "he / she / it drove", text: "ēgit: ēg- (agit: drives)" },
          { k: "perf.3s", label: "3rd singular, perfect", meaning: "he / she / it took", text: "cēpit: cēp- (capit: takes)" },
          { k: "perf.3s", label: "3rd singular, perfect", meaning: "he / she / it fled", text: "fūgit: a long ū (fugit: flees)" }
        ]
      },
      questions: [
        { id: "c12-perf-1", type: "choice", shuffle: true,
          prompt: "<i>agō, agere, ēgī, āctum</i>: which form means “he / she / it drove”?",
          options: forms(["ēgit", "agit", "aget", "agēbat"]), answer: "ēgit",
          whyNot: {
            "agit": "<i>Agit</i>, with the short <b>a</b> of <i>agere</i>, is the present, “he / she / it drives”. “Drove” is done.",
            "aget": "<i>Aget</i> is the future, “he / she / it will drive”: an <b>e</b> before <b>-t</b>. “Drove” is done.",
            "agēbat": "<i>Agēbat</i> ends in <b>-ēbat</b>: the imperfect, “he / she / it was driving”, going on. “Drove” is done."
          },
          clues: [
            { say: "“Drove” is done: the stem of the third part, <i>ēgī</i>.", eliminates: "agit" },
            { say: "<b>-ēbā-</b> is “was driving”.", eliminates: "agēbat" }
          ],
          why: "Take the third part, <i>ēgī</i>, and take off <b>-ī</b>: <i>ēg-</i>. Add the perfect’s <b>-it</b>: <b>ēgit</b>, “he / she / it drove, has driven”. Its ē, not a, tells it from <i>agit</i>." },
        { id: "c12-perf-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy <u>came</u> yesterday.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), HERI(), T(P(v("vēnit", "veniō", "came"), "."))],
          translation: "The boy <b>came</b> yesterday.",
          options: forms(["vēnit", "venit", "veniet", "veniēbat"]), answer: "vēnit",
          whyNot: {
            "venit": "<i>Venit</i>, with a short <b>e</b>, is the present, “he / she / it comes”. “Came” has a long <b>ē</b>.",
            "veniet": "<i>Veniet</i>, with <b>-iet</b>, is the future, “he / she / it will come”. <i>Heri</i>, “yesterday”, is past.",
            "veniēbat": "<i>Veniēbat</i> ends in <b>-iēbat</b>: the imperfect, “he / she / it was coming”, going on. “Came” is done."
          },
          clues: [
            { say: "Look at the first vowel: the third part is <i>vēnī</i>, with a long <b>ē</b>.", eliminates: "venit" },
            { say: "<i>Heri</i>, “yesterday”: not the future.", eliminates: "veniet" }
          ],
          why: "Look at the first vowel. The third part <i>vēnī</i> gives the stem <i>vēn-</i>, with a long ē: <b>vēnit</b>, “he came”. With a short e, <i>venit</i> is “he comes”." },
        { id: "c12-perf-3", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>capiō, capere, cēpī</i>, “take”?",
          chart: chart("The <b>perfect</b> of <i>capiō</i>", ["cēpī", "cēpistī", "cēpit", "cēpimus", "cēpistis", "cēpērunt"], "3p",
            { caption: "The perfect of capiō", tense: "perf", verb: "ch10-capio" }),
          options: forms(["cēpērunt", "capiunt", "capient", "capiēbant"]), answer: "cēpērunt",
          whyNot: {
            "capiunt": "<i>Capiunt</i> is the present, “they take”, on <i>cap-</i>. Every row of this chart starts with <i>cēp-</i>.",
            "capient": "<i>Capient</i>, with <b>-ient</b>, is the future, “they will take”, on <i>cap-</i>. The chart’s rows are on <i>cēp-</i>.",
            "capiēbant": "<i>Capiēbant</i> ends in <b>-iēbant</b>: the imperfect, “they were taking”. The chart’s rows are on <i>cēp-</i>."
          },
          clues: [
            { say: "Every row of the chart starts with <i>cēp-</i>.", eliminates: "capiunt" },
            { say: "“They” in the perfect ends in <b>-ērunt</b>.", eliminates: "capiēbant" }
          ],
          why: "The chart is the perfect: every row is on <i>cēp-</i>, from <i>cēpī</i>. “They” there is <b>-ērunt</b>: <b>cēpērunt</b>, “they took, they have taken”." },
        { id: "c12-perf-4", type: "choice", shuffle: true, gap: true,
          prompt: "“I <u>saw</u> your father.”" + GAP_PROMPT,
          words: [n("Patrem", "acc", "pater"), A(n("tuum", "acc", "tuus"), "Patrem"), T(P(v("vīdī", "videō", "(I) saw"), "."))],
          translation: "I <b>saw</b> your father.",
          options: forms(["vīdī", "videō", "vīdit", "vidēbō"]), answer: "vīdī",
          whyNot: {
            "videō": "<i>Videō</i>, with <b>-eō</b>, is the present, “I see”. “Saw” is done.",
            "vīdit": "<i>Vīdit</i> ends in <b>-it</b>: “he / she / it saw”. The English says “I”, and the perfect’s “I” is <b>-ī</b>.",
            "vidēbō": "<i>Vidēbō</i> has <b>-bō</b>: the future, “I will see”. “Saw” is done."
          },
          clues: [
            { say: "“Saw” is done: the third part’s stem, <i>vīd-</i>.", eliminates: "videō" },
            { say: "“I” in the perfect is <b>-ī</b>, not <b>-it</b>.", eliminates: "vīdit" }
          ],
          why: "“Saw” is done: take the third part of <i>videō</i>. <i>Vīdī</i> is itself the perfect’s “I”: <b>vīdī</b>, “I saw, I have seen”. <i>Patrem</i> is the one seen." },
        { id: "c12-perf-5", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>led</u> us well.”" + GAP_PROMPT,
          words: [nf("Nōs", "acc", "ego", "us"), BENE(), T(P(v("dūxistī", "dūcō", "you (sg.) led"), "."))],
          translation: "You <b>led</b> us well.",
          options: forms(["dūxistī", "dīxistī", "dūcis", "dūxistis"]), answer: "dūxistī",
          whyNot: {
            "dīxistī": "<i>Dīxistī</i>, with an <b>ī</b>, is from <i>dīcō</i>: “you (sg.) said”. “Led” is from <i>dūcō</i>.",
            "dūcis": "<i>Dūcis</i>, with <b>-is</b> on <i>dūc-</i>, is the present, “you (sg.) lead”. “Led” is done: <i>dūx-</i>.",
            "dūxistis": "<i>Dūxistis</i> ends in <b>-istis</b>: “you (pl.) led”. The prompt says “you (sg.)”: one person."
          },
          clues: [
            { say: "“Lead” is <i>dūcō</i>, with a <b>u</b>: <i>dūxī</i>.", eliminates: "dīxistī" },
            { say: "One person: <b>-istī</b>.", eliminates: "dūxistis" }
          ],
          why: "Find the entry of “lead”: <i>dūcō, dūcere, dūxī</i>. One person spoken to, in the perfect, is <b>-istī</b>: <b>dūxistī</b>. <i>Dīcō</i> gives <i>dīxī</i>: mind the vowel." },
        { id: "c12-perf-6", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>gave</u> gifts to Mother.”" + GAP_PROMPT,
          words: [nf("Mātrī", "dat", "māter", "to mother"), n("dōna", "acc", "dōnum"), T(P(v("dedimus", "dō", "we gave"), "."))],
          translation: "We <b>gave</b> gifts to Mother.",
          options: forms(["dedimus", "damus", "dabimus", "dedistis"]), answer: "dedimus",
          whyNot: {
            "damus": "<i>Damus</i> is the present, “we give”, with no <i>ded-</i>. “Gave” is done.",
            "dabimus": "<i>Dabimus</i> has <b>-bi-</b>: the future, “we will give”. “Gave” is done.",
            "dedistis": "<i>Dedistis</i> ends in <b>-istis</b>: “you (pl.) gave”. The English says “we”: <b>-imus</b>."
          },
          clues: [
            { say: "The third part of <i>dō</i> is <i>dedī</i>: “gave” starts with <i>ded-</i>.", eliminates: "damus" },
            { say: "“We”: <b>-imus</b>.", eliminates: "dedistis" }
          ],
          why: "Take the third part of <i>dō</i>: <i>dedī</i>. It doubles its beginning and is not in <b>-āvī</b>. <i>ded-</i> + <b>-imus</b>, the perfect’s “we”: <b>dedimus</b>, “we gave”." },
        { id: "c12-perf-7", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) <u>wrote</u> a good letter.”" + GAP_PROMPT,
          words: [n("Litterās", "acc", "litterae"), A(n("bonās", "acc", "bonus"), "Litterās"), T(P(v("scrīpsistis", "scrībō", "you (pl.) wrote"), "."))],
          translation: "You <b>wrote</b> a good letter.",
          options: forms(["scrīpsistis", "scrībitis", "scrīpsistī", "scrīpsimus"]), answer: "scrīpsistis",
          whyNot: {
            "scrībitis": "<i>Scrībitis</i>, with <b>-itis</b> on <i>scrīb-</i>, is the present, “you (pl.) write”. “Wrote” is done: <i>scrīps-</i>.",
            "scrīpsistī": "<i>Scrīpsistī</i> ends in <b>-istī</b>: “you (sg.) wrote”, one person. The prompt says “you (pl.)”.",
            "scrīpsimus": "<i>Scrīpsimus</i> ends in <b>-imus</b>: “we wrote”. The prompt says “you (pl.)”: <b>-istis</b>."
          },
          clues: [
            { say: "“Wrote” is done: the stem of <i>scrīpsī</i>.", eliminates: "scrībitis" },
            { say: "More than one person: <b>-istis</b>, not <b>-istī</b>.", eliminates: "scrīpsistī" }
          ],
          why: "Find who: “you (pl.)”, more than one: <b>-istis</b>. Put it on the stem of <i>scrīpsī</i>, where the b of <i>scrībō</i> is a p: <b>scrīpsistis</b>, “you (pl.) wrote”." },
        { id: "c12-perf-8", type: "sentence", shuffle: true, prompt: FORM_PROMPT,
          words: [n("Caesar", "nom", "Caesar"), PR(n("cōnsul", "pred", "cōnsul"), "Caesar", "has been"), P(VT("fuit", "sum", "be", "perfect"), ".")],
          translation: "Caesar <b>has been</b> consul.",
          options: cells([["perf.3s", "he / she / it has been"], ["impf.3s", "he / she / it was"], ["fut.3s", "he / she / it will be"], ["pres.3s", "he / she / it is"]]), answer: "perf.3s",
          whyNot: {
            "impf.3s": "The imperfect would be <i>erat</i>, on <b>er-</b>. <i>Fuit</i> is built on <i>fu-</i>, the third part’s stem.",
            "fut.3s": "The future would be <i>erit</i>, on <b>er-</b>. <i>Fuit</i> is built on <i>fu-</i>, from <i>fuī</i>.",
            "pres.3s": "The present would be <i>est</i>. <i>Fuit</i> is built on <i>fu-</i>, from <i>fuī</i>, the third part."
          },
          clues: [
            { say: "<i>Fu-</i> is the stem of <i>fuī</i>, the third part of <i>sum</i>.", eliminates: "pres.3s" },
            { say: "The imperfect of <i>sum</i> starts with <b>er-</b>.", eliminates: "impf.3s" }
          ],
          why: "Find the stem: <i>fu-</i>, from <i>fuī</i>, the third part of <i>sum</i>. On it <b>-it</b> is the perfect’s “he / she / it”: <i>fuit</i>, “has been”, <b>3rd singular, perfect</b>." },
        { id: "c12-perf-9", type: "sentence", shuffle: true, prompt: FORM_PROMPT,
          words: [INF("Venīre", "veniō", "to come"), NON(), P(VT("potuī", "possum", "be able", "perfect"), ".")],
          translation: "I <b>have</b> not <b>been able</b> to come.",
          options: cells([["perf.1s", "I have been able"], ["pres.1s", "I can, I am able"], ["impf.1s", "I was able"], ["fut.1s", "I will be able"]]), answer: "perf.1s",
          whyNot: {
            "pres.1s": "The present would be <i>possum</i>, on <b>pos-</b>. This form is <i>potuī</i>, on <i>potu-</i>.",
            "impf.1s": "The imperfect would be <i>poteram</i>, with <b>-eram</b> on <i>pot-</i>. <i>Potuī</i> has a <b>u</b> and ends in <b>-ī</b>.",
            "fut.1s": "The future would be <i>poterō</i>, with <b>-erō</b> on <i>pot-</i>. <i>Potuī</i> has a <b>u</b> and ends in <b>-ī</b>."
          },
          clues: [
            { say: "<i>Potu-</i> is the stem of <i>potuī</i>, the third part of <i>possum</i>.", eliminates: "pres.1s" },
            { say: "<i>Poteram</i> and <i>poterō</i> have <b>-er-</b>. Does <i>potuī</i>?", eliminates: "fut.1s" }
          ],
          why: "Look it up: <i>possum, posse, potuī</i>. The verb is the third part itself, the perfect’s “I”: <b>1st singular, perfect</b>, “I have been able”." },
        { id: "c12-perf-10", type: "choice", shuffle: true, gap: true,
          prompt: "“Patience <u>conquered</u> fear.”" + GAP_PROMPT,
          words: [n("Patientia", "nom", "patientia"), n("timōrem", "acc", "timor"), T(P(v("vīcit", "vincō", "conquered"), "."))],
          translation: "Patience <b>conquered</b> fear.",
          options: forms(["vīcit", "vīxit", "vincit", "vincet"]), answer: "vīcit",
          whyNot: {
            "vīxit": "<i>Vīxit</i>, with an <b>x</b>, is from <i>vīvō</i>: “he / she / it lived”. “Conquer” is <i>vincō</i>: <i>vīcī</i>.",
            "vincit": "<i>Vincit</i>, with the <b>n</b> of <i>vincere</i>, is the present, “he / she / it conquers”. “Conquered” is done.",
            "vincet": "<i>Vincet</i>, with an <b>e</b> before <b>-t</b>, is the future, “he / she / it will conquer”. “Conquered” is done."
          },
          clues: [
            { say: "<i>Vincō</i> gives <i>vīcī</i>, with a <b>c</b>. <i>Vīxī</i> is another verb’s.", eliminates: "vīxit" },
            { say: "“Conquered” is done, not now: the <b>n</b> of <i>vincō</i> is gone.", eliminates: "vincit" }
          ],
          why: "Find the entry of “conquer”: <i>vincō, vincere, vīcī</i>. Its stem <i>vīc-</i> + <b>-it</b>: <b>vīcit</b>, “he / she / it conquered”. <i>Vīxit</i>, from <i>vīvō</i>, is “lived”." },
        { id: "c12-perf-11", type: "choice", shuffle: true,
          prompt: "<i>veniō, venīre, vēnī, ventum</i>: which form means “we came”?",
          options: forms(["vēnimus", "venīmus", "veniēmus", "vēnistis"]), answer: "vēnimus",
          whyNot: {
            "venīmus": "<i>Venīmus</i>, with a short <b>e</b> and a long <b>ī</b>, is the present, “we come”. “Came” has the long ē of <i>vēnī</i>.",
            "veniēmus": "<i>Veniēmus</i>, with <b>-iē-</b>, is the future, “we will come”. “Came” is done.",
            "vēnistis": "<i>Vēnistis</i> ends in <b>-istis</b>: “you (pl.) came”. The prompt asks for “we”: <b>-imus</b>."
          },
          clues: [
            { say: "The perfect has the long <b>ē</b> of <i>vēnī</i>; the present has a long <b>ī</b>.", eliminates: "venīmus" },
            { say: "“We”: <b>-imus</b>, not <b>-istis</b>.", eliminates: "vēnistis" }
          ],
          why: "Take the stem of <i>vēnī</i>, <i>vēn-</i>, and the perfect’s “we”, <b>-imus</b>: <b>vēnimus</b>, “we came”. Only the long marks tell it from <i>venīmus</i>, “we come”." }
      ]
    },

    /* ============================ FILE 3 ============================ */
    {
      id: "c12-meaning", n: 3, title: "Called or Was Calling?", notebook: "c12-laudo",
      blurb: "Two past tenses: one shows the act going on, one shows it done.",
      briefing: [
        { mood: "wave",
          say: "Latin gives you <b>two</b> past tenses now." },
        { mood: "point",
          say: "The imperfect shows the act going on, or done again and again: <i>vocābat</i>, “he was calling, he used to call”." },
        { mood: "think", show: "recap",
          say: "Two pasts of <i>vocō</i>. The perfect shows it done: <i>vocāvit</i>, “he called” or “he has called”." },
        { mood: "point",
          say: "English “did call” is the perfect too: <i>nōn vocāvit</i>, “he did not call”." },
        { mood: "search", say: "Going on, or done? Let’s find out." }
      ],
      recap: {
        kind: "suspects",
        items: [
          { k: "impf.3s", label: "3rd singular, imperfect", meaning: "he / she / it was calling", text: "vocābat: -bat, going on (used to call)" },
          { k: "perf.3s", label: "3rd singular, perfect", meaning: "he / she / it called", text: "vocāvit: vocāv-, done (has called, did call)" }
        ]
      },
      questions: [
        { id: "c12-mean-1", type: "choice", shuffle: true,
          prompt: "What does <i>vocāvit</i> mean?",
          options: meanings([["perf.3s", "he / she / it called, has called"], ["impf.3s", "he / she / it was calling"], ["pres.3s", "he / she / it calls"], ["fut.3s", "he / she / it will call"]]), answer: "perf.3s",
          whyNot: {
            "impf.3s": "“Was calling” is the imperfect, <i>vocābat</i>, with <b>-bat</b>: going on. <i>Vocāvit</i> has a <b>v</b> instead.",
            "pres.3s": "“Calls” would be <i>vocat</i>, the present: <b>-at</b>, and no <b>v</b>. <i>Vocāvit</i> has the <b>v</b> of <i>vocāvī</i>.",
            "fut.3s": "“Will call” would be <i>vocābit</i>, with <b>-bit</b>. <i>Vocāvit</i> is built on <i>vocāv-</i>: done."
          },
          clues: [
            { say: "<i>Vocāv-</i> is the stem of the third part, <i>vocāvī</i>: done.", eliminates: "pres.3s" },
            { say: "“Was calling” needs <b>-bā-</b>.", eliminates: "impf.3s" }
          ],
          why: "Find the stem: <i>vocāv-</i>, from the third part <i>vocāvī</i>. With <b>-it</b> it is the perfect, the act done: <b>he / she / it called, has called</b>." },
        { id: "c12-mean-2", type: "choice", shuffle: true,
          prompt: "What does <i>scrībēbant</i> mean?",
          options: meanings([["impf.3p", "they were writing, used to write"], ["perf.3p", "they wrote, have written"], ["pres.3p", "they write"], ["fut.3p", "they will write"]]), answer: "impf.3p",
          whyNot: {
            "perf.3p": "“They wrote” is the perfect, <i>scrīpsērunt</i>, on <i>scrīps-</i>. <i>Scrībēbant</i> ends in <b>-ēbant</b>: going on.",
            "pres.3p": "“They write” would be <i>scrībunt</i>, now. <i>Scrībēbant</i> ends in <b>-ēbant</b>: past, going on.",
            "fut.3p": "“They will write” would be <i>scrībent</i>. <i>Scrībēbant</i> ends in <b>-ēbant</b>: past, going on."
          },
          clues: [
            { say: "<b>-ēbā-</b>: the act going on, the imperfect.", eliminates: "perf.3p" },
            { say: "“Write” now would be <i>scrībunt</i>.", eliminates: "pres.3p" }
          ],
          why: "Find the sign: the imperfect’s <b>-bā-</b>, here in <b>-ēbant</b>. The act was going on: <b>they were writing, used to write</b>." },
        { id: "c12-mean-3", type: "choice", shuffle: false,
          prompt: "<i>mānsimus</i>, from <i>maneō, manēre, mānsī, mānsum</i>: which tense?",
          options: tenses(["pres", "impf", "perf"], { pres: "we remain", impf: "we were remaining", perf: "we remained, have remained" }), answer: "perf",
          whyNot: {
            pres: "The present would be <i>manēmus</i>, on <i>man-</i>. <i>Mānsimus</i> is on <i>māns-</i>, the third part’s stem.",
            impf: "The imperfect would be <i>manēbāmus</i>, with <b>-bā-</b> on <i>man-</i>. <i>Mānsimus</i> has neither."
          },
          clues: [
            { say: "<i>Māns-</i> is the stem of the third part, <i>mānsī</i>.", eliminates: "pres" },
            { say: "Is there <b>-bā-</b> in <i>mānsimus</i>?" }
          ],
          why: "Find the stem: <i>māns-</i>, from the third part <i>mānsī</i>. <b>-imus</b> on that stem is the perfect’s “we”: <b>Perfect</b>, “we remained, we have remained”." },
        { id: "c12-mean-4", type: "choice", shuffle: true, gap: true,
          prompt: "“Mother <u>was calling</u> the girls.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), n("puellās", "acc", "puella"), T(P(v("vocābat", "vocō", "was calling"), "."))],
          translation: "Mother <b>was calling</b> the girls.",
          options: forms(["vocābat", "vocāvit", "vocat", "vocābit"]), answer: "vocābat",
          whyNot: {
            "vocāvit": "<i>Vocāvit</i>, on <i>vocāv-</i>, is the perfect, “she called”: done. “Was calling” is going on.",
            "vocat": "<i>Vocat</i>, with <b>-at</b>, is the present, “she calls”: now. “Was calling” is past.",
            "vocābit": "<i>Vocābit</i> has <b>-bi-</b>: the future, “she will call”. “Was calling” is past."
          },
          clues: [
            { say: "“Was calling” is going on: the imperfect, not the perfect.", eliminates: "vocāvit" },
            { say: "<b>-bi-</b> says “will”.", eliminates: "vocābit" }
          ],
          why: "“Was calling” is going on in the past: the imperfect, with its sign <b>-bā-</b> on the present stem: <b>vocābat</b>. <i>Vocāvit</i> would say the calling is done." },
        { id: "c12-mean-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The doctor <u>has come</u> to the gate.”" + GAP_PROMPT,
          words: [n("Medicus", "nom", "medicus"), AD(), AFTER(n("portam", "acc", "porta"), "ad"), T(P(v("vēnit", "veniō", "has come"), "."))],
          translation: "The doctor <b>has come</b> to the gate.",
          options: forms(["vēnit", "veniēbat", "veniet", "vēnistī"]), answer: "vēnit",
          whyNot: {
            "veniēbat": "<i>Veniēbat</i> ends in <b>-iēbat</b>: the imperfect, “he was coming”, going on. “Has come” is done.",
            "veniet": "<i>Veniet</i>, with <b>-iet</b>, is the future, “he will come”. “Has come” is done already.",
            "vēnistī": "<i>Vēnistī</i> ends in <b>-istī</b>: “you (sg.) came”. The doctor is “he”: <b>-it</b>."
          },
          clues: [
            { say: "“Has come” is done: no <b>-bā-</b>.", eliminates: "veniēbat" },
            { say: "The doctor is “he”: <b>-it</b>.", eliminates: "vēnistī" }
          ],
          why: "“Has come” is done, and it matters now: the perfect. On <i>vēn-</i>, from <i>vēnī</i>, “he” is <b>-it</b>: <b>vēnit</b>, with a long ē." },
        { id: "c12-mean-6", type: "choice", shuffle: true, gap: true,
          prompt: "“Yesterday I <u>did</u> not <u>see</u> Caesar.”" + GAP_PROMPT,
          words: [HERI(true), n("Caesarem", "acc", "Caesar"), NON(), T(P(v("vīdī", "videō", "(I) saw"), "."))],
          translation: "Yesterday I <b>did</b> not <b>see</b> Caesar.",
          options: forms(["vīdī", "vidēbam", "videō", "vīdit"]), answer: "vīdī",
          whyNot: {
            "vidēbam": "<i>Vidēbam</i> ends in <b>-bam</b>: the imperfect, “I was seeing”. “Did see” is the perfect.",
            "videō": "<i>Videō</i>, with <b>-eō</b>, is the present, “I see”. “Did not see” is past and done.",
            "vīdit": "<i>Vīdit</i> ends in <b>-it</b>: “he / she / it saw”. The English says “I”: the perfect’s <b>-ī</b>."
          },
          clues: [
            { say: "English “did” goes with the perfect.", eliminates: "vidēbam" },
            { say: "“I”: <b>-ī</b>, not <b>-it</b>.", eliminates: "vīdit" }
          ],
          why: "“Did not see” is the perfect: <i>nōn</i> <b>vīdī</b>, “I did not see”. English uses “did” with “not”; Latin uses the perfect." },
        { id: "c12-mean-7", type: "choice", shuffle: true, gap: true,
          prompt: "“They <u>used to live</u> in Asia.”" + GAP_PROMPT,
          words: [IN(true), AFTER(n("Asiā", "abl", "Asia"), "in"), T(P(v("vīvēbant", "vīvō", "(they) used to live"), "."))],
          translation: "They <b>used to live</b> in Asia.",
          options: forms(["vīvēbant", "vīxērunt", "vīvunt", "vīvent"]), answer: "vīvēbant",
          whyNot: {
            "vīxērunt": "<i>Vīxērunt</i>, with <b>-ērunt</b> on <i>vīx-</i>, is the perfect, “they lived”: done. “Used to live” is going on.",
            "vīvunt": "<i>Vīvunt</i>, with <b>-unt</b>, is the present, “they live”: now. “Used to live” is past.",
            "vīvent": "<i>Vīvent</i>, with <b>-ent</b>, is the future, “they will live”. “Used to live” is past."
          },
          clues: [
            { say: "“Used to” goes with the imperfect.", eliminates: "vīxērunt" },
            { say: "“Used to live” is past, not now.", eliminates: "vīvunt" }
          ],
          why: "“Used to live” is the imperfect: <b>vīvēbant</b>, ending in <b>-ēbant</b>. <i>Vīxērunt</i>, “they lived”, would tell it as done, not going on." },
        { id: "c12-mean-8", type: "choice", shuffle: true, gap: true,
          prompt: "“Caesar <u>sent</u> a letter to the consul.”" + GAP_PROMPT,
          words: [n("Caesar", "nom", "Caesar"), n("litterās", "acc", "litterae"), AD(), AFTER(n("cōnsulem", "acc", "cōnsul"), "ad"), T(P(v("mīsit", "mittō", "sent"), "."))],
          translation: "Caesar <b>sent</b> a letter to the consul.",
          options: forms(["mīsit", "mittēbat", "mittit", "mittet"]), answer: "mīsit",
          whyNot: {
            "mittēbat": "<i>Mittēbat</i> ends in <b>-ēbat</b>: the imperfect, “he was sending”, going on. “Sent” is done.",
            "mittit": "<i>Mittit</i>, with <b>-it</b> on <i>mitt-</i>, is the present, “he sends”. “Sent” is done: <i>mīs-</i>.",
            "mittet": "<i>Mittet</i>, with <b>-et</b>, is the future, “he will send”. “Sent” is done."
          },
          clues: [
            { say: "“Sent” is done: no <b>-bā-</b>.", eliminates: "mittēbat" },
            { say: "“Sent” comes from the third part, <i>mīsī</i>, not from <i>mitt-</i>.", eliminates: "mittit" }
          ],
          why: "“Sent” is done: the perfect, on the stem of the third part. <i>mittō, mittere, mīsī</i>: <i>mīs-</i> + <b>-it</b>, <b>mīsit</b>, “he sent”." },
        { id: "c12-mean-9", type: "choice", shuffle: true,
          prompt: "What does <i>docuistī</i> mean?",
          options: meanings([["perf.2s", "you (sg.) taught, have taught"], ["impf.2s", "you (sg.) were teaching"], ["perf.2p", "you (pl.) taught, have taught"], ["pres.2s", "you (sg.) teach"]]), answer: "perf.2s",
          whyNot: {
            "impf.2s": "“You (sg.) were teaching” would be <i>docēbās</i>, with <b>-bā-</b>. <i>Docuistī</i> is on <i>docu-</i>: done.",
            "perf.2p": "“You (pl.) taught” would be <i>docuistis</i>, with <b>-istis</b>. <i>Docuistī</i> ends in <b>-istī</b>: one person.",
            "pres.2s": "“You (sg.) teach” would be <i>docēs</i>, now. <i>Docuistī</i> is on <i>docu-</i>, from <i>docuī</i>: done."
          },
          clues: [
            { say: "<i>Docu-</i> is the stem of the third part, <i>docuī</i>: done.", eliminates: "impf.2s" },
            { say: "<b>-istī</b> is one person; <b>-istis</b> is more.", eliminates: "perf.2p" }
          ],
          why: "Read stem and ending: <i>docu-</i>, from <i>docuī</i>, and <b>-istī</b>, one person spoken to in the perfect: <b>you (sg.) taught, have taught</b>." },
        { id: "c12-mean-10", type: "choice", shuffle: true,
          prompt: "Which form means “she has learned”?",
          options: forms(["didicit", "docuit", "discit", "discēbat"]), answer: "didicit",
          whyNot: {
            "docuit": "<i>Docuit</i> is from <i>doceō</i>: “she has taught”. Learning is <i>discō</i>.",
            "discit": "<i>Discit</i>, with <b>-it</b> on <i>disc-</i>, is the present, “she learns”. “Has learned” is done.",
            "discēbat": "<i>Discēbat</i> ends in <b>-ēbat</b>: the imperfect, “she was learning”, going on. “Has learned” is done."
          },
          clues: [
            { say: "<i>Doceō</i> is “teach”, not “learn”.", eliminates: "docuit" },
            { say: "“Has learned” is done: no <b>-bā-</b>.", eliminates: "discēbat" }
          ],
          why: "Find the entry of “learn”: <i>discō, discere, didicī</i>. Its third part doubles its beginning. <i>didic-</i> + <b>-it</b>: <b>didicit</b>, “she learned, she has learned”." }
      ]
    },

    /* ============================ FILE 4 ============================ */
    {
      id: "c12-pluperfect", n: 4, title: "Had Done: laudāveram", notebook: "c12-laudo",
      blurb: "One step further back: laudāveram, I had praised.",
      briefing: [
        { mood: "wave",
          say: "A story sometimes steps back: before he came, she <b>had</b> written." },
        { mood: "think", show: "recap",
          say: "That is the pluperfect: the perfect stem and <b>-eram, -erās, -erat, -erāmus, -erātis, -erant</b>. They look like <i>eram</i>, “I was”." },
        { mood: "point",
          say: "<i>Laudāveram</i>, “I had praised”; <i>ēgerat</i>, “he had driven”; <i>fuerant</i>, “they had been”." },
        { mood: "point", point: "notebook", chart: "c12-laudo",
          say: "Mind “they”: <i>laudāvērunt</i>, “they praised”; <i>laudāverant</i>, “they had praised”. The chart is in your <b>Notebook</b>." },
        { mood: "search", say: "Let’s step back in time, Detective." }
      ],
      recap: {
        kind: "endings",
        items: [
          /* (2.15) two fingerprints, the first ending and the look-alike of “they”: six rows of forms stood taller
             than a phone's screen beside his lines. The six endings are his line of beat 2, and the whole chart is
             in the Notebook, where beat 4 points */
          { ending: "-eram", k: "verb", number: "pluperfect", example: "laudāveram", meaning: "I had praised", hook: "Like eram, on laudāv-." },
          { ending: "-erant", k: "verb", number: "pluperfect", example: "laudāverant", meaning: "they had praised", hook: "Not -ērunt, “they praised”." }
        ]
      },
      questions: [
        { id: "c12-plup-1", type: "choice", shuffle: true,
          prompt: "Which form means “I had praised”?",
          options: forms(["laudāveram", "laudāvī", "laudābam", "laudābō"]), answer: "laudāveram",
          whyNot: {
            "laudāvī": "<i>Laudāvī</i> is the perfect, “I praised”. “Had praised” needs the pluperfect’s sign <b>-erā-</b>.",
            "laudābam": "<i>Laudābam</i> ends in <b>-bam</b> on the present stem: “I was praising”, going on. “Had praised” is done.",
            "laudābō": "<i>Laudābō</i> ends in <b>-bō</b>: the future, “I will praise”. “Had praised” is past and done."
          },
          clues: [
            { say: "“Had praised” is built on the perfect stem, <i>laudāv-</i>.", eliminates: "laudābam" },
            { say: "“Had” needs <b>-eram</b>, not the perfect’s <b>-ī</b>.", eliminates: "laudāvī" }
          ],
          why: "“Had” calls for the pluperfect: the perfect stem <i>laudāv-</i> and <b>-eram</b>, like <i>eram</i>, “I was”: <b>laudāveram</b>. <i>Laudābam</i> is “I was praising”." },
        { id: "c12-plup-2", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>had warned</u> me.”" + GAP_PROMPT,
          words: [nf("Mē", "acc", "ego", "me"), T(P(v("monuerās", "moneō", "you (sg.) had warned"), "."))],
          translation: "You <b>had warned</b> me.",
          options: forms(["monuerās", "monuistī", "monēbās", "monuerātis"]), answer: "monuerās",
          whyNot: {
            "monuistī": "<i>Monuistī</i> is the perfect, “you (sg.) warned”. “Had warned” needs the pluperfect’s sign <b>-erā-</b>.",
            "monēbās": "<i>Monēbās</i> has <b>-bā-</b>: “you (sg.) were warning”, not “had warned”.",
            "monuerātis": "<i>Monuerātis</i> ends in <b>-tis</b>: “you (pl.) had warned”. The prompt says “you (sg.)”: <b>-s</b>."
          },
          clues: [
            { say: "“Had” is <b>-erā-</b> on the perfect stem <i>monu-</i>.", eliminates: "monēbās" },
            { say: "One person: <b>-s</b>, not <b>-tis</b>.", eliminates: "monuerātis" }
          ],
          why: "“Had” calls for the pluperfect: the perfect stem <i>monu-</i> and <b>-erās</b>, like <i>erās</i>, “you (sg.) were”: <b>monuerās</b>, “you (sg.) had warned”." },
        { id: "c12-plup-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet <u>had written</u> many poems.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), A(n("multa", "acc", "multus"), "carmina"), n("carmina", "acc", "carmen"), T(P(v("scrīpserat", "scrībō", "had written"), "."))],
          translation: "The poet <b>had written</b> many poems.",
          options: forms(["scrīpserat", "scrīpsit", "scrībēbat", "scrīpserant"]), answer: "scrīpserat",
          whyNot: {
            "scrīpsit": "<i>Scrīpsit</i> is the perfect, “he wrote”. “Had written” needs <b>-erat</b>.",
            "scrībēbat": "<i>Scrībēbat</i> ends in <b>-ēbat</b>: the imperfect, “he was writing”, going on. “Had written” is done.",
            "scrīpserant": "<i>Scrīpserant</i> ends in <b>-nt</b>: “they had written”. One poet: <b>-t</b>."
          },
          clues: [
            { say: "“Had” is <b>-era-</b> on the perfect stem <i>scrīps-</i>.", eliminates: "scrībēbat" },
            { say: "One poet: <b>-t</b>, not <b>-nt</b>.", eliminates: "scrīpserant" }
          ],
          why: "Find the third part, <i>scrīpsī</i>, and its stem <i>scrīps-</i>. “Had” is the pluperfect, and its “he / she / it” is <b>-erat</b>: <b>scrīpserat</b>, “he had written”." },
        { id: "c12-plup-4", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>had heard</u> the rumor.”" + GAP_PROMPT,
          words: [n("Fāmam", "acc", "fāma"), T(P(v("audīverāmus", "audiō", "we had heard"), "."))],
          translation: "We <b>had heard</b> the rumor.",
          options: forms(["audīverāmus", "audīvimus", "audiēbāmus", "audīverātis"]), answer: "audīverāmus",
          whyNot: {
            "audīvimus": "<i>Audīvimus</i> is the perfect, “we heard”. “Had heard” needs the pluperfect’s sign <b>-erā-</b>.",
            "audiēbāmus": "<i>Audiēbāmus</i> has <b>-iēbā-</b>: the imperfect, “we were hearing”, going on. “Had heard” is done.",
            "audīverātis": "<i>Audīverātis</i> ends in <b>-tis</b>: “you (pl.) had heard”. The English says “we”: <b>-mus</b>."
          },
          clues: [
            { say: "“Had” is <b>-erā-</b> on the perfect stem <i>audīv-</i>.", eliminates: "audiēbāmus" },
            { say: "“We”: <b>-mus</b>.", eliminates: "audīverātis" }
          ],
          why: "“Had heard” is the pluperfect: the perfect stem <i>audīv-</i> and <b>-erāmus</b>, like <i>erāmus</i>, “we were”: <b>audīverāmus</b>." },
        { id: "c12-plup-5", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) <u>had made</u> a new road.”" + GAP_PROMPT,
          words: [n("Viam", "acc", "via"), A(n("novam", "acc", "novus"), "Viam"), T(P(v("fēcerātis", "faciō", "you (pl.) had made"), "."))],
          translation: "You <b>had made</b> a new road.",
          options: forms(["fēcerātis", "fēcistis", "faciēbātis", "fēcerās"]), answer: "fēcerātis",
          whyNot: {
            "fēcistis": "<i>Fēcistis</i> is the perfect, “you (pl.) made”. “Had made” needs the pluperfect’s sign <b>-erā-</b>.",
            "faciēbātis": "<i>Faciēbātis</i> has <b>-iēbā-</b>: the imperfect, “you (pl.) were making”, going on. “Had made” is done.",
            "fēcerās": "<i>Fēcerās</i> ends in a lone <b>-s</b>: “you (sg.) had made”. The prompt says “you (pl.)”: <b>-tis</b>."
          },
          clues: [
            { say: "“Had made” is built on <i>fēc-</i>, the stem of <i>fēcī</i>.", eliminates: "faciēbātis" },
            { say: "More than one person: <b>-tis</b>.", eliminates: "fēcerās" }
          ],
          why: "Take the third part of <i>faciō</i>, <i>fēcī</i>: stem <i>fēc-</i>. “Had” for “you (pl.)” is <b>-erātis</b>: <b>fēcerātis</b>, “you (pl.) had made”." },
        { id: "c12-plup-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmers <u>had come</u> to the gate.”" + GAP_PROMPT,
          words: [n("Agricolae", "nom", "agricola"), AD(), AFTER(n("portam", "acc", "porta"), "ad"), T(P(v("vēnerant", "veniō", "had come"), "."))],
          translation: "The farmers <b>had come</b> to the gate.",
          options: forms(["vēnerant", "vēnērunt", "veniēbant", "vēnerat"]), answer: "vēnerant",
          whyNot: {
            "vēnērunt": "<i>Vēnērunt</i>, with <b>-ērunt</b>, is the perfect, “they came”. “Had come” is <b>-erant</b>.",
            "veniēbant": "<i>Veniēbant</i> ends in <b>-iēbant</b>: the imperfect, “they were coming”, going on. “Had come” is done.",
            "vēnerat": "<i>Vēnerat</i> ends in <b>-t</b>: “he / she / it had come”. <i>Agricolae</i> is more than one: <b>-nt</b>."
          },
          clues: [
            { say: "<b>-ērunt</b> is “they came”; “had come” is <b>-erant</b>.", eliminates: "vēnērunt" },
            { say: "More than one farmer: <b>-nt</b>.", eliminates: "vēnerat" }
          ],
          why: "Ask who: the farmers, “they”. The pluperfect’s “they” is <b>-erant</b> on <i>vēn-</i>: <b>vēnerant</b>, “they had come”. Mind <i>vēnērunt</i>, “they came”." },
        { id: "c12-plup-7", type: "sentence", shuffle: true, prompt: FORM_PROMPT,
          words: [n("Pater", "nom", "pater"), A(n("meus", "nom", "meus"), "Pater"), PR(n("medicus", "pred", "medicus"), "Pater", "had been"), P(VT("fuerat", "sum", "be", "pluperfect"), ".")],
          translation: "My father <b>had been</b> a doctor.",
          options: cells([["plup.3s", "he / she / it had been"], ["perf.3s", "he / she / it has been"], ["impf.3s", "he / she / it was"], ["fut.3s", "he / she / it will be"]]), answer: "plup.3s",
          whyNot: {
            "perf.3s": "The perfect would be <i>fuit</i>, “has been”, with no <b>-er-</b>. <i>Fuerat</i> ends in <b>-erat</b>: “had”.",
            "impf.3s": "The imperfect would be <i>erat</i>, on <b>er-</b>. <i>Fuerat</i> starts with <i>fu-</i>, the stem of <i>fuī</i>.",
            "fut.3s": "The future would be <i>erit</i>, on <b>er-</b>. <i>Fuerat</i> starts with <i>fu-</i>, from <i>fuī</i>."
          },
          clues: [
            { say: "<i>Fu-</i> is the perfect stem of <i>sum</i>: not <i>erat</i> or <i>erit</i>.", eliminates: "impf.3s" },
            { say: "<b>-erat</b> after the stem: “had”.", eliminates: "perf.3s" }
          ],
          why: "Find the stem: <i>fu-</i>, from <i>fuī</i>. After it comes <b>-erat</b>, like <i>erat</i>: the pluperfect, “had been”, <b>3rd singular, pluperfect</b>." },
        { id: "c12-plup-8", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>dūcō, dūcere, dūxī</i>, “lead”?",
          chart: chart("The <b>pluperfect</b> of <i>dūcō</i>", ["dūxeram", "dūxerās", "dūxerat", "dūxerāmus", "dūxerātis", "dūxerant"], "3p",
            { caption: "The pluperfect of dūcō", tense: "plup", verb: "ch08-duco" }),
          options: forms(["dūxerant", "dūxērunt", "dūcēbant", "dīxerant"]), answer: "dūxerant",
          whyNot: {
            "dūxērunt": "<i>Dūxērunt</i> ends in <b>-ērunt</b>: the perfect, “they led”. This chart is the pluperfect: “they” is <b>-erant</b>.",
            "dūcēbant": "<i>Dūcēbant</i> is the imperfect, “they were leading”, on <i>dūc-</i>. Every row of the chart is on <i>dūx-</i>.",
            "dīxerant": "<i>Dīxerant</i>, with an <b>ī</b>, is from <i>dīcō</i>: “they had said”. The chart is of <i>dūcō</i>, “lead”."
          },
          clues: [
            { say: "Every row of the chart starts with <i>dūx-</i>.", eliminates: "dīxerant" },
            { say: "Every row has <b>-era-</b> or <b>-erā-</b> after the stem: “had”.", eliminates: "dūxērunt" }
          ],
          why: "Read the rows: <i>dūx-</i> and the pluperfect’s endings. Its “they” is <b>-erant</b>, not the perfect’s <b>-ērunt</b>: <b>dūxerant</b>, “they had led”." },
        { id: "c12-plup-9", type: "choice", shuffle: true,
          prompt: "Three come from the second part, <i>agere</i>. Which one comes from the third part, <i>ēgī</i>?",
          options: forms(["ēgerat", "agēbat", "aget", "agit"]), answer: "ēgerat",
          whyNot: {
            "agēbat": "<i>Agēbat</i> starts with <b>ag-</b>, from <i>agere</i>: “he / she / it was driving”. <i>Ēgī</i> starts with <b>ē</b>.",
            "aget": "<i>Aget</i> starts with <b>ag-</b>, from <i>agere</i>: “he / she / it will drive”. <i>Ēgī</i> starts with <b>ē</b>.",
            "agit": "<i>Agit</i> starts with <b>ag-</b>, from <i>agere</i>: “he / she / it drives”. <i>Ēgī</i> starts with <b>ē</b>."
          },
          clues: [
            { say: "The third part, <i>ēgī</i>, starts with a long <b>ē</b>.", eliminates: "agēbat" },
            { say: "<i>Agit</i> starts with <i>ag-</i>.", eliminates: "agit" }
          ],
          why: "<b>Ēgerat</b>, “he / she / it had driven”: <i>ēg-</i>, from <i>ēgī</i>. Present, imperfect and future come from <i>agere</i>; perfect, pluperfect and future perfect from <i>ēgī</i>." },
        { id: "c12-plup-10", type: "choice", shuffle: true, gap: true,
          prompt: "“I <u>had been able</u> to help the girl.”" + GAP_PROMPT,
          words: [n("Puellam", "acc", "puella"), INF("iuvāre", "iuvō", "to help"), T(P(v("potueram", "possum", "(I) had been able"), "."))],
          translation: "I <b>had been able</b> to help the girl.",
          options: forms(["potueram", "poteram", "potuī", "poterō"]), answer: "potueram",
          whyNot: {
            "poteram": "<i>Poteram</i> is the imperfect, “I was able”: no <b>u</b>, no perfect stem.",
            "potuī": "<i>Potuī</i> is the perfect, “I have been able”. “Had” needs <b>-eram</b>.",
            "poterō": "<i>Poterō</i>, with <b>-erō</b> on <i>pot-</i>, is the future, “I will be able”. “Had been able” is past."
          },
          clues: [
            { say: "“Had been able” is built on <i>potu-</i>, the stem of <i>potuī</i>.", eliminates: "poteram" },
            { say: "“Had” needs <b>-eram</b>.", eliminates: "potuī" }
          ],
          why: "Take the stem of <i>potuī</i>, <i>potu-</i>, and the pluperfect’s “I”, <b>-eram</b>: <b>potueram</b>, “I had been able”. Without the <b>u</b>, <i>poteram</i> is “I was able”." }
      ]
    },

    /* ============================ FILE 5 ============================ */
    {
      id: "c12-futperf", n: 5, title: "Will Have Done: laudāverō", notebook: "c12-laudo",
      blurb: "Done by then: laudāverō, I will have praised.",
      briefing: [
        { mood: "wave",
          say: "One tense more: what <b>will be done</b> by a moment still to come." },
        { mood: "point", point: "notebook", chart: "c12-laudo",
          say: "The future perfect, <i>laudāverō</i>: the perfect stem and <b>-erō, -eris, -erit, -erimus, -eritis, -erint</b>. Like <i>erō</i>, but “they” is <b>-erint</b>. See your <b>Notebook</b>." },
        { mood: "point",
          say: "<i>Laudāverō</i>, “I will have praised”: by tomorrow the praising will be done." },
        { mood: "think", show: "recap",
          say: "Three look-alikes for “they” on <i>laudāv-</i>: <i>laudāvērunt</i>, “praised”; <i>laudāverant</i>, “had praised”; <i>laudāverint</i>, “will have praised”." },
        { mood: "search", say: "What will have been done? Let’s find out." }
      ],
      recap: {
        kind: "suspects",
        items: [
          { k: "perf.3p", label: "3rd plural, perfect", meaning: "they praised", text: "laudāvērunt: -ērunt, a long ē" },
          { k: "plup.3p", label: "3rd plural, pluperfect", meaning: "they had praised", text: "laudāverant: -erant, like erant" },
          { k: "futp.3p", label: "3rd plural, future perfect", meaning: "they will have praised", text: "laudāverint: -erint, not -erunt" }
        ]
      },
      questions: [
        { id: "c12-futp-1", type: "choice", shuffle: true,
          prompt: "Which form means “I will have praised”?",
          options: forms(["laudāverō", "laudābō", "laudāveram", "laudāvī"]), answer: "laudāverō",
          whyNot: {
            "laudābō": "<i>Laudābō</i>, with <b>-bō</b> on the present stem, is the future, “I will praise”. “Will have” needs <i>laudāv-</i>.",
            "laudāveram": "<i>Laudāveram</i> ends in <b>-eram</b>: the pluperfect, “I had praised”. “Will have” is <b>-erō</b>.",
            "laudāvī": "<i>Laudāvī</i>, with <b>-ī</b>, is the perfect, “I praised”. “Will have praised” is still to come."
          },
          clues: [
            { say: "“Will have” is built on the perfect stem, <i>laudāv-</i>.", eliminates: "laudābō" },
            { say: "<b>-eram</b> is “had”, not “will have”.", eliminates: "laudāveram" }
          ],
          why: "“Will have” is the future perfect: the perfect stem <i>laudāv-</i> and <b>-erō</b>, like <i>erō</i>, “I will be”: <b>laudāverō</b>." },
        { id: "c12-futp-2", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>will have seen</u> Caesar.”" + GAP_PROMPT,
          words: [n("Caesarem", "acc", "Caesar"), T(P(v("vīderis", "videō", "you (sg.) will have seen"), "."))],
          translation: "You <b>will have seen</b> Caesar.",
          options: forms(["vīderis", "vidēbis", "vīderās", "vīderitis"]), answer: "vīderis",
          whyNot: {
            "vidēbis": "<i>Vidēbis</i> is the future, “you (sg.) will see”: <b>-bi-</b> on <i>vidē-</i>. “Will have seen” is on <i>vīd-</i>.",
            "vīderās": "<i>Vīderās</i> has <b>-erā-</b>: the pluperfect, “you (sg.) had seen”. “Will have” is <b>-eri-</b>.",
            "vīderitis": "<i>Vīderitis</i> ends in <b>-tis</b>: “you (pl.) will have seen”. The prompt says “you (sg.)”: <b>-s</b>."
          },
          clues: [
            { say: "“Will have seen” is built on <i>vīd-</i>, the stem of <i>vīdī</i>.", eliminates: "vidēbis" },
            { say: "One person: <b>-s</b>, not <b>-tis</b>.", eliminates: "vīderitis" }
          ],
          why: "“Will have seen” is the future perfect: <i>vīd-</i>, from <i>vīdī</i>, and <b>-eris</b>, like <i>eris</i>, “you (sg.) will be”: <b>vīderis</b>." },
        { id: "c12-futp-3", type: "choice", shuffle: true, gap: true,
          prompt: "“Tomorrow the consul <u>will have come</u>.”" + GAP_PROMPT,
          words: [CRAS(true), n("cōnsul", "nom", "cōnsul"), T(P(v("vēnerit", "veniō", "will have come"), "."))],
          translation: "Tomorrow the consul <b>will have come</b>.",
          options: forms(["vēnerit", "veniet", "vēnerat", "vēnit"]), answer: "vēnerit",
          whyNot: {
            "veniet": "<i>Veniet</i>, with <b>-iet</b>, is the future, “he will come”: not yet done.",
            "vēnerat": "<i>Vēnerat</i>, with <b>-erat</b>, is the pluperfect, “he had come”. “Will have” is <b>-erit</b>: one letter apart.",
            "vēnit": "<i>Vēnit</i>, with <b>-it</b>, is the perfect, “he came”. <i>Crās</i>, “tomorrow”, is still to come."
          },
          clues: [
            { say: "“Will have come” is built on <i>vēn-</i>, the stem of <i>vēnī</i>.", eliminates: "veniet" },
            { say: "<b>-erat</b> is “had”; “will have” is <b>-erit</b>.", eliminates: "vēnerat" }
          ],
          why: "“Will have” is the future perfect: <i>vēn-</i> + <b>-erit</b>, like <i>erit</i>, “he / she / it will be”: <b>vēnerit</b>. One letter apart, <i>vēnerat</i> is “had come”." },
        { id: "c12-futp-4", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>will have learned</u> much.”" + GAP_PROMPT,
          words: [nf("Multa", "acc", "multus", "much, many things"), T(P(v("didicerimus", "discō", "we will have learned"), "."))],
          translation: "We <b>will have learned</b> much.",
          options: forms(["didicerimus", "discēmus", "didicerāmus", "didicimus"]), answer: "didicerimus",
          whyNot: {
            "discēmus": "<i>Discēmus</i>, with <b>-ēmus</b> on <i>disc-</i>, is the future, “we will learn”. “Will have learned” is on <i>didic-</i>.",
            "didicerāmus": "<i>Didicerāmus</i>, with <b>-erā-</b>, is the pluperfect, “we had learned”. “Will have” is <b>-eri-</b>.",
            "didicimus": "<i>Didicimus</i>, with <b>-imus</b>, is the perfect, “we learned”. “Will have learned” is still to come."
          },
          clues: [
            { say: "“Will have learned” is built on <i>didic-</i>, from <i>didicī</i>.", eliminates: "discēmus" },
            { say: "<b>-erā-</b> is “had”; “will have” is <b>-eri-</b>.", eliminates: "didicerāmus" }
          ],
          why: "“Will have” is the future perfect: <i>didic-</i>, from <i>didicī</i>, and <b>-erimus</b>, like <i>erimus</i>: <b>didicerimus</b>, “we will have learned”." },
        { id: "c12-futp-5", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) <u>will have done</u> your duty.”" + GAP_PROMPT,
          words: [n("Officium", "acc", "officium"), A(n("vestrum", "acc", "vester"), "Officium"), T(P(v("fēceritis", "faciō", "you (pl.) will have done"), "."))],
          translation: "You <b>will have done</b> your duty.",
          options: forms(["fēceritis", "faciētis", "fēcerātis", "fēceris"]), answer: "fēceritis",
          whyNot: {
            "faciētis": "<i>Faciētis</i>, with <b>-iētis</b>, is the future, “you (pl.) will do”: not yet done.",
            "fēcerātis": "<i>Fēcerātis</i>, with <b>-erā-</b>, is the pluperfect, “you (pl.) had done”. “Will have” is <b>-eri-</b>.",
            "fēceris": "<i>Fēceris</i> ends in a lone <b>-s</b>: “you (sg.) will have done”. The prompt says “you (pl.)”: <b>-tis</b>."
          },
          clues: [
            { say: "<b>-erā-</b> is “had”; “will have” is <b>-eri-</b>.", eliminates: "fēcerātis" },
            { say: "More than one person: <b>-tis</b>.", eliminates: "fēceris" }
          ],
          why: "“Will have done” is the future perfect: <i>fēc-</i>, from <i>fēcī</i>, and <b>-eritis</b>: <b>fēceritis</b>. <i>Faciō</i> is “do” with a duty." },
        { id: "c12-futp-6", type: "choice", shuffle: true,
          prompt: "Which form means “they will have praised”?",
          options: forms(["laudāverint", "laudāvērunt", "laudāverant", "laudābunt"]), answer: "laudāverint",
          whyNot: {
            "laudāvērunt": "<i>Laudāvērunt</i>, with <b>-ērunt</b>, is the perfect, “they praised”. “Will have” is <b>-erint</b>.",
            "laudāverant": "<i>Laudāverant</i>, with <b>-erant</b>, is the pluperfect, “they had praised”. “Will have” is <b>-erint</b>.",
            "laudābunt": "<i>Laudābunt</i>, with <b>-bunt</b>, is the future, “they will praise”. “Will have praised” needs <i>laudāv-</i>."
          },
          clues: [
            { say: "<b>-ērunt</b> is “they praised”.", eliminates: "laudāvērunt" },
            { say: "<b>-erant</b> is “they had praised”.", eliminates: "laudāverant" }
          ],
          why: "<i>laudāv-</i> + <b>-erint</b>: <b>laudāverint</b>, “they will have praised”. Not <i>-erunt</i>, as in <i>erunt</i>: the future perfect has <b>-erint</b>." },
        { id: "c12-futp-7", type: "choice", shuffle: false,
          prompt: "<i>mīserit</i>, from <i>mittō, mittere, mīsī, missum</i>: which tense?",
          options: tenses(["perf", "plup", "futp"], { perf: "he / she / it has sent", plup: "he / she / it had sent", futp: "he / she / it will have sent" }), answer: "futp",
          whyNot: {
            perf: "The perfect would be <i>mīsit</i>, with no <b>-er-</b>. <i>Mīserit</i> has <b>-erit</b>: “will have”.",
            plup: "The pluperfect would be <i>mīserat</i>, with <b>-erat</b>. <i>Mīserit</i> has <b>-erit</b>, with an i."
          },
          clues: [
            { say: "The perfect would be <i>mīsit</i>. Is there <b>-er-</b> in <i>mīserit</i>?", eliminates: "perf" },
            { say: "<b>-erat</b> is “had”; <b>-erit</b> is “will have”." }
          ],
          why: "Read what follows the stem <i>mīs-</i>: <b>-erit</b>, like <i>erit</i>, “will be”. That is the <b>Future perfect</b>: “he / she / it will have sent”." },
        { id: "c12-futp-8", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>videō, vidēre, vīdī</i>, “see”?",
          chart: chart("The <b>future perfect</b> of <i>videō</i>", ["vīderō", "vīderis", "vīderit", "vīderimus", "vīderitis", "vīderint"], "3p",
            { caption: "The future perfect of videō", tense: "futp", verb: "ch01-video" }),
          options: forms(["vīderint", "vīdērunt", "vīderant", "vidēbunt"]), answer: "vīderint",
          whyNot: {
            "vīdērunt": "<i>Vīdērunt</i>, with <b>-ērunt</b>, is the perfect, “they saw”. This chart is the future perfect: <b>-erint</b>.",
            "vīderant": "<i>Vīderant</i>, with <b>-erant</b>, is the pluperfect, “they had seen”. This chart’s “they” is <b>-erint</b>.",
            "vidēbunt": "<i>Vidēbunt</i>, with <b>-bunt</b> on <i>vidē-</i>, is the future, “they will see”. Every row starts with <i>vīd-</i>."
          },
          clues: [
            { say: "Every row has <b>-eri-</b> or <b>-erō</b>: “will have”. Not <b>-erant</b>.", eliminates: "vīderant" },
            { say: "Every row starts with <i>vīd-</i>.", eliminates: "vidēbunt" }
          ],
          why: "The rows are the future perfect: <i>vīd-</i> and <b>-erō, -eris, -erit</b>. Its “they” is <b>-erint</b>, not <b>-erunt</b>: <b>vīderint</b>, “they will have seen”." },
        { id: "c12-futp-9", type: "choice", shuffle: true,
          prompt: "Which form means “I will have been”?",
          options: forms(["fuerō", "erō", "fueram", "fuī"]), answer: "fuerō",
          whyNot: {
            "erō": "<i>Erō</i>, with no <b>fu-</b>, is the future, “I will be”. “Will have been” is on <i>fu-</i>.",
            "fueram": "<i>Fueram</i>, with <b>-eram</b>, is the pluperfect, “I had been”. “Will have” is <b>-erō</b>.",
            "fuī": "<i>Fuī</i>, with <b>-ī</b>, is the perfect, “I have been”. “Will have been” needs <b>-erō</b>."
          },
          clues: [
            { say: "“Will have been” is built on <i>fu-</i>, from <i>fuī</i>.", eliminates: "erō" },
            { say: "<b>-eram</b> is “had”.", eliminates: "fueram" }
          ],
          why: "Take the stem of <i>fuī</i>, <i>fu-</i>, and the future perfect’s “I”, <b>-erō</b>: <b>fuerō</b>, “I will have been”. On <i>fu-</i>, <i>sum</i> takes the same endings as every verb." },
        { id: "c12-futp-10", type: "choice", shuffle: true,
          prompt: "What does <i>potuerit</i> mean?",
          options: meanings([["futp.3s", "he / she / it will have been able"], ["fut.3s", "he / she / it will be able"], ["plup.3s", "he / she / it had been able"], ["perf.3s", "he / she / it has been able"]]), answer: "futp.3s",
          whyNot: {
            "fut.3s": "“Will be able” would be <i>poterit</i>, with no <i>potu-</i>.",
            "plup.3s": "“Had been able” would be <i>potuerat</i>, with <b>-erat</b>. <i>Potuerit</i> has <b>-erit</b>.",
            "perf.3s": "“Has been able” would be <i>potuit</i>, with no <b>-er-</b>. <i>Potuerit</i> has <b>-erit</b>: “will have”."
          },
          clues: [
            { say: "<i>Potu-</i> is the stem of <i>potuī</i>: done.", eliminates: "fut.3s" },
            { say: "<b>-erit</b>, not <b>-erat</b>.", eliminates: "plup.3s" }
          ],
          why: "Read stem and ending: <i>potu-</i>, from <i>potuī</i>, and <b>-erit</b>, like <i>erit</i>: the future perfect, <b>he / she / it will have been able</b>." }
      ]
    },

    /* ============================ FILE 6 ============================ */
    {
      id: "c12-parts", n: 6, title: "Learn the Thirds: dedī, mīsī", notebook: "c12-capio",
      blurb: "Find a verb’s entry and its third part: cecidit is from cadō.",
      briefing: [
        { mood: "wave",
          say: "The first family is kind: <b>-ō, -āre, -āvī, -ātum</b>, almost every time." },
        { mood: "point",
          say: "The other families must be learned verb by verb. Some thirds get an <b>s</b> or an <b>x</b>: <i>dūxī, scrīpsī, mīsī</i>. Some a long vowel: <i>vēnī, vīdī, cēpī</i>." },
        { mood: "think", show: "recap",
          say: "Some double their beginning: <i>dedī, didicī, cecidī</i>. Some take a <b>u</b>: <i>monuī, docuī, potuī</i>." },
        { mood: "point",
          say: "To read a form, find its entry: <i>cecidērunt</i> has <i>cecid-</i>, from <i>cecidī</i>, the third part of <i>cadō</i>: “they fell”." },
        { mood: "search",
          say: "Mind the look-alikes: <i>vīcī</i>, “I conquered”; <i>vīxī</i>, “I lived”; <i>vīdī</i>, “I saw”. Let’s go!" }
      ],
      recap: {
        kind: "endings",
        items: [
          { ending: "s, x", k: "verb", number: "third part", example: "dūxī", meaning: "an s or an x: scrīpsī", hook: "from dūcō, scrībō" },
          { ending: "ē, ī", k: "verb", number: "third part", example: "vēnī", meaning: "a longer vowel: vīdī", hook: "from veniō, videō" },
          { ending: "de-", k: "verb", number: "third part", example: "dedī", meaning: "a doubled beginning: cecidī", hook: "from dō, cadō" },
          { ending: "-uī", k: "verb", number: "third part", example: "monuī", meaning: "a u: potuī", hook: "from moneō, possum" }
        ]
      },
      questions: [
        { id: "c12-parts-1", type: "choice", shuffle: true,
          prompt: "<i>cecidit</i>: which verb is it from?",
          options: forms(["cadō, cadere", "capiō, capere", "cēnō, cēnāre", "creō, creāre"]), answer: "cadō, cadere",
          whyNot: {
            "capiō, capere": "<i>Capiō</i>’s third part is <i>cēpī</i>: “he / she / it took” is <i>cēpit</i>. <i>Cecidit</i> doubles its beginning.",
            "cēnō, cēnāre": "<i>Cēnō</i> is first family: <i>cēnāvī</i>, <i>cēnāvit</i>. <i>Cecidit</i> has no <b>-āv-</b>.",
            "creō, creāre": "<i>Creō</i> is first family: <i>creāvī</i>, <i>creāvit</i>. <i>Cecidit</i> has no <b>-āv-</b>."
          },
          clues: [
            { say: "<i>Capiō</i> gives <i>cēpī</i>, with no doubled beginning.", eliminates: "capiō, capere" },
            { say: "Almost every first-family verb has a third part in <b>-āvī</b>.", eliminates: "creō, creāre" }
          ],
          why: "Take off <b>-it</b>: <i>cecid-</i>, with a doubled beginning. That is the stem of <i>cecidī</i>, the third part of <b>cadō, cadere</b>: <i>cecidit</i>, “he / she / it fell”." },
        { id: "c12-parts-2", type: "choice", shuffle: true,
          prompt: "<i>dō, dare, ___, datum</i>: which is the third part?",
          options: forms(["dedī", "didicī", "dabō", "dabam"]), answer: "dedī",
          whyNot: {
            "didicī": "<i>Didicī</i> is the third part of <i>discō</i>, “learn”. This entry is <i>dō</i>, “give”.",
            "dabō": "<i>Dabō</i>, with <b>-bō</b>, is the future, “I will give”, not a principal part.",
            "dabam": "<i>Dabam</i>, with <b>-bam</b>, is the imperfect, “I was giving”. A principal part is never the imperfect."
          },
          clues: [
            { say: "<i>Didicī</i> belongs to <i>discō</i>.", eliminates: "didicī" },
            { say: "The third part ends in <b>-ī</b>.", eliminates: "dabō" }
          ],
          why: "<b>dedī</b>, “I gave”: <i>dō</i> is first family, but its third part doubles its beginning and is not in <b>-āvī</b>." },
        { id: "c12-parts-3", type: "choice", shuffle: true,
          prompt: "<i>maneō, manēre, ___, mānsum</i>: which is the third part?",
          options: forms(["mānsī", "monuī", "mīsī", "manēbō"]), answer: "mānsī",
          whyNot: {
            "monuī": "<i>Monuī</i> is the third part of <i>moneō</i>, “warn”. This entry is <i>maneō</i>, “remain”.",
            "mīsī": "<i>Mīsī</i> is the third part of <i>mittō</i>, “send”. This entry is <i>maneō</i>, “remain”.",
            "manēbō": "<i>Manēbō</i>, with <b>-bō</b>, is the future, “I will remain”. The third part is the perfect, “I remained”, in <b>-ī</b>."
          },
          clues: [
            { say: "<i>Monuī</i> belongs to <i>moneō</i>.", eliminates: "monuī" },
            { say: "<i>Mīsī</i> belongs to <i>mittō</i>.", eliminates: "mīsī" }
          ],
          why: "Second-family thirds must be learned: <i>docuī</i>, but <i>vīdī</i>. <i>Maneō</i> takes an <b>s</b>: <b>mānsī</b>, “I remained”. The fourth part, <i>mānsum</i>, has it too." },
        { id: "c12-parts-4", type: "choice", shuffle: true,
          prompt: "Which form is from <i>vīvō</i> and means “they lived”?",
          options: forms(["vīxērunt", "vīcērunt", "vīdērunt", "vīvunt"]), answer: "vīxērunt",
          whyNot: {
            "vīcērunt": "<i>Vīcērunt</i> is from <i>vincō</i>: “they conquered”. <i>Vīvō</i> gives <i>vīxī</i>, with an <b>x</b>.",
            "vīdērunt": "<i>Vīdērunt</i> is from <i>videō</i>: “they saw”. <i>Vīvō</i> gives <i>vīxī</i>, with an <b>x</b>.",
            "vīvunt": "<i>Vīvunt</i>, with <b>-unt</b> on <i>vīv-</i>, is the present, “they live”. “Lived” is done."
          },
          clues: [
            { say: "<i>Vīvō</i> gives <i>vīxī</i>, with an <b>x</b>.", eliminates: "vīcērunt" },
            { say: "“Lived” is done, not now.", eliminates: "vīvunt" }
          ],
          why: "<i>vīvō, vīvere, vīxī, vīctum</i>: <i>vīx-</i> + <b>-ērunt</b>, <b>vīxērunt</b>, “they lived”. <i>Vīcī</i> is <i>vincō</i>’s; <i>vīdī</i> is <i>videō</i>’s." },
        { id: "c12-parts-5", type: "choice", shuffle: true,
          prompt: "Which form is from <i>dīcō</i> and means “you (sg.) said”?",
          options: forms(["dīxistī", "dūxistī", "didicistī", "dīcis"]), answer: "dīxistī",
          whyNot: {
            "dūxistī": "<i>Dūxistī</i>, with a <b>u</b>, is from <i>dūcō</i>: “you (sg.) led”. <i>Dīcō</i> keeps its <b>ī</b>: <i>dīxī</i>.",
            "didicistī": "<i>Didicistī</i> is from <i>discō</i>: “you (sg.) learned”. <i>Dīcō</i> gives <i>dīxī</i>.",
            "dīcis": "<i>Dīcis</i>, with <b>-is</b> on <i>dīc-</i>, is the present, “you (sg.) say”. “Said” is done."
          },
          clues: [
            { say: "<i>Dīcō</i> keeps its <b>ī</b>: <i>dīxī</i>.", eliminates: "dūxistī" },
            { say: "“Said” is done, not now.", eliminates: "dīcis" }
          ],
          why: "<i>dīcō, dīcere, dīxī, dictum</i>: <i>dīx-</i> + <b>-istī</b>, <b>dīxistī</b>, “you (sg.) said”. <i>Dūxistī</i>, from <i>dūcō</i>, is “you (sg.) led”." },
        { id: "c12-parts-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy <u>fell</u> in the field.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), IN(), AFTER(n("agrō", "abl", "ager"), "in"), T(P(v("cecidit", "cadō", "fell"), "."))],
          translation: "The boy <b>fell</b> in the field.",
          options: forms(["cecidit", "cadit", "cēpit", "cadet"]), answer: "cecidit",
          whyNot: {
            "cadit": "<i>Cadit</i>, with <b>-it</b> on <i>cad-</i>, is the present, “he falls”. “Fell” is done: <i>cecid-</i>.",
            "cēpit": "<i>Cēpit</i> is from <i>capiō</i>: “he took”. “Fall” is <i>cadō</i>.",
            "cadet": "<i>Cadet</i>, with <b>-et</b>, is the future, “he will fall”. “Fell” is done."
          },
          clues: [
            { say: "“Fell” is done: the third part of <i>cadō</i>, <i>cecidī</i>.", eliminates: "cadit" },
            { say: "<i>Cēpit</i> belongs to <i>capiō</i>, “take”.", eliminates: "cēpit" }
          ],
          why: "“Fell” is done: the perfect, on the third part of <i>cadō, cadere, cecidī</i>. <i>cecid-</i> + <b>-it</b>: <b>cecidit</b>, “he fell”." },
        { id: "c12-parts-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors <u>lost</u> the money.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), n("pecūniam", "acc", "pecūnia"), T(P(v("āmīsērunt", "āmittō", "lost"), "."))],
          translation: "The sailors <b>lost</b> the money.",
          options: forms(["āmīsērunt", "mīsērunt", "āmittunt", "āmīsit"]), answer: "āmīsērunt",
          whyNot: {
            "mīsērunt": "<i>Mīsērunt</i> is from <i>mittō</i>: “they sent”. “Lose” is <i>āmittō</i>, with <b>ā-</b>.",
            "āmittunt": "<i>Āmittunt</i>, with <b>-unt</b> on <i>āmitt-</i>, is the present, “they lose”. “Lost” is done.",
            "āmīsit": "<i>Āmīsit</i> is “he / she / it lost”: one person. The sailors are more than one: <b>-ērunt</b>."
          },
          clues: [
            { say: "“Lose” is <i>āmittō</i>, with <b>ā-</b> in front.", eliminates: "mīsērunt" },
            { say: "More than one sailor: <b>-ērunt</b>.", eliminates: "āmīsit" }
          ],
          why: "<i>āmittō, āmittere, āmīsī, āmissum</i>: <i>āmīs-</i> + <b>-ērunt</b>, <b>āmīsērunt</b>, “they lost”. It goes like <i>mittō, mīsī</i>." },
        { id: "c12-parts-8", type: "choice", shuffle: true,
          prompt: "<i>sum, esse, ___, futūrum</i>: which is the third part?",
          options: forms(["fuī", "erō", "eram", "potuī"]), answer: "fuī",
          whyNot: {
            "erō": "<i>Erō</i>, with <b>-ō</b> on <i>er-</i>, is the future, “I will be”, not a principal part.",
            "eram": "<i>Eram</i>, with <b>-am</b> on <i>er-</i>, is the imperfect, “I was”. A principal part is never the imperfect.",
            "potuī": "<i>Potuī</i> is the third part of <i>possum</i>, “be able”. This entry is <i>sum</i>."
          },
          clues: [
            { say: "<i>Potuī</i> belongs to <i>possum</i>.", eliminates: "potuī" },
            { say: "The third part ends in <b>-ī</b>.", eliminates: "eram" }
          ],
          why: "<i>Sum</i>’s third part must be learned: it does not look like <i>sum</i>. <b>fuī</b>, “I have been”, gives the stem <i>fu-</i>: <i>fuistī</i>, <i>fuit</i>." },
        { id: "c12-parts-9", type: "choice", shuffle: true,
          prompt: "Which form means “you (sg.) have been able”?",
          options: forms(["potuistī", "poterās", "poteris", "fuistī"]), answer: "potuistī",
          whyNot: {
            "poterās": "<i>Poterās</i> is the imperfect, “you (sg.) were able”, on <i>pot-</i>. “Have been able” is on <i>potu-</i>.",
            "poteris": "<i>Poteris</i> is the future, “you (sg.) will be able”, on <i>pot-</i>. “Have been able” is on <i>potu-</i>.",
            "fuistī": "<i>Fuistī</i> is from <i>sum</i>: “you (sg.) have been”. “Been able” is <i>possum</i>: <i>potuī</i>."
          },
          clues: [
            { say: "“Been able” is <i>possum</i>: its third part is <i>potuī</i>.", eliminates: "fuistī" },
            { say: "“Have been able” is built on <i>potu-</i>.", eliminates: "poteris" }
          ],
          why: "Find the third part of <i>possum</i>: <i>potuī</i>, stem <i>potu-</i>. Add <b>-istī</b>, the perfect’s “you (sg.)”: <b>potuistī</b>, “you (sg.) have been able”." },
        { id: "c12-parts-10", type: "choice", shuffle: true,
          prompt: "<i>gessit</i>: which verb is it from?",
          options: forms(["gerō, gerere", "agō, agere", "trahō, trahere", "discō, discere"]), answer: "gerō, gerere",
          whyNot: {
            "agō, agere": "<i>Agō</i>’s third part is <i>ēgī</i>: “he / she / it drove” would be <i>ēgit</i>, not <i>gessit</i>.",
            "trahō, trahere": "<i>Trahō</i>’s third part is <i>trāxī</i>: “he / she / it dragged” would be <i>trāxit</i>.",
            "discō, discere": "<i>Discō</i>’s third part is <i>didicī</i>: “he / she / it learned” would be <i>didicit</i>."
          },
          clues: [
            { say: "<i>Agō</i> gives <i>ēgī</i>.", eliminates: "agō, agere" },
            { say: "<i>Discō</i> gives <i>didicī</i>.", eliminates: "discō, discere" }
          ],
          why: "Take off <b>-it</b>: <i>gess-</i>, the stem of <i>gessī</i>, the third part of <b>gerō, gerere</b>; its r became <b>ss</b>. <i>Gessit</i>: “he / she / it carried”." },
        { id: "c12-parts-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher <u>taught</u> the students well.”" + GAP_PROMPT,
          words: [n("Magistra", "nom", "magister"), n("discipulōs", "acc", "discipulus"), BENE(), T(P(v("docuit", "doceō", "taught"), "."))],
          translation: "The teacher <b>taught</b> the students well.",
          options: forms(["docuit", "didicit", "dūxit", "docet"]), answer: "docuit",
          whyNot: {
            "didicit": "<i>Didicit</i> is from <i>discō</i>: “she learned”. The teacher teaches.",
            "dūxit": "<i>Dūxit</i> is from <i>dūcō</i>: “she led”. “Taught” is <i>doceō</i>.",
            "docet": "<i>Docet</i>, with <b>-et</b> on <i>doc-</i>, is the present, “she teaches”. “Taught” is done."
          },
          clues: [
            { say: "The students learn; the teacher teaches: <i>doceō</i>.", eliminates: "didicit" },
            { say: "“Taught” is done, not now.", eliminates: "docet" }
          ],
          why: "The teacher teaches: <i>doceō, docēre, docuī</i>. “Taught” is done: <i>docu-</i> + <b>-it</b>, <b>docuit</b>, “she taught”." },
        { id: "c12-parts-12", type: "choice", shuffle: true,
          prompt: "Which of these verbs has a third part in <b>-āvī</b>?",
          options: forms(["creō, creāre", "dō, dare", "iuvō, iuvāre", "cadō, cadere"]), answer: "creō, creāre",
          whyNot: {
            "dō, dare": "<i>Dō</i> is first family, but its third part is <i>dedī</i>.",
            "iuvō, iuvāre": "<i>Iuvō</i> is first family, but its third part is <i>iūvī</i>.",
            "cadō, cadere": "<i>Cadō</i>, with the short e of <i>cadere</i>, is third family: <i>cecidī</i>, not <b>-āvī</b>."
          },
          clues: [
            { say: "<i>Cadere</i> has a short e: not the first family.", eliminates: "cadō, cadere" },
            { say: "<i>Dō</i> gives <i>dedī</i>.", eliminates: "dō, dare" }
          ],
          why: "Look for <b>-āre</b>, then for the odd ones: <i>dō</i> gives <i>dedī</i>, <i>iuvō</i> gives <i>iūvī</i>. <i>Creō</i> is regular: <b>creō, creāre, creāvī, creātum</b>." }
      ]
    },

    /* ============================ FILE 7 ============================ */
    {
      id: "c12-words", n: 7, title: "Father, Mother, Caesar",
      blurb: "pater, māter, Caesar, a doctor, and prō with the ablative.",
      briefing: [
        { mood: "wave",
          say: "New people: <i>pater</i>, <i>māter</i>, <i>Caesar</i>, an <i>adulēscēns</i>, a <i>medicus</i> or a <i>medica</i>." },
        { mood: "point",
          say: "<i>Pater, patris</i>; <i>māter, mātris</i>: the <b>e</b> drops out of the stem, as in <i>frāter, frātris</i>." },
        { mood: "think", show: "recap",
          say: "<i>Prō</i> takes the <b>ablative</b>: <i>prō patriā</i>, “for the country”." },
        { mood: "point",
          say: "Two little words of time: <i>diū</i>, “for a long time”; <i>nūper</i>, “recently”." },
        { mood: "search", say: "Let’s meet the new words, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "abl", text: "prō + ablative: prō patriā, for the country" },
          { k: "gen", text: "pater, patris; māter, mātris: the e drops out" },
          { k: "nom", text: "Caesar, Caesaris; adulēscēns, adulēscentis" }
        ]
      },
      questions: [
        { id: "c12-words-1", type: "choice", shuffle: true, gap: true,
          prompt: "“I see <u>father’s</u> field.”" + GAP_PROMPT,
          words: [n("Agrum", "acc", "ager"), T(nf("patris", "gen", "pater", "of the father")), P(v("videō", "videō", "(I) see"), ".")],
          translation: "I see <b>father’s</b> field.",
          options: forms(["patris", "patrī", "patrem", "pater"]), answer: "patris",
          whyNot: {
            "patrī": "<i>Patrī</i> is the dative, “to or for father”. Nothing is given to father here: the field is his.",
            "patrem": "<i>Patrem</i> is the object form: then I would see father himself.",
            "pater": "<i>Pater</i> is the subject form. Here “I” am the one who sees."
          },
          clues: [
            { say: "“Father’s” is “of the father”: the genitive.", eliminates: "patrī" },
            { say: "The field is seen, not father.", eliminates: "patrem" }
          ],
          why: "“Father’s” is the genitive: <i>patr-</i> + <b>-is</b>, <b>patris</b>, “of the father”. The e of <i>pater</i> drops out." },
        { id: "c12-words-2", type: "choice", shuffle: true, gap: true,
          prompt: "“We give roses <u>to mother</u>.”" + GAP_PROMPT,
          words: [T(nf("Mātrī", "dat", "māter", "to mother")), n("rosās", "acc", "rosa"), P(v("damus", "dō", "we give"), ".")],
          translation: "We give roses <b>to mother</b>.",
          options: forms(["mātrī", "mātris", "mātrem", "māter"]), answer: "mātrī",
          whyNot: {
            "mātris": "<i>Mātris</i> is the genitive, “of mother”. Here the roses are given to mother.",
            "mātrem": "<i>Mātrem</i> is the object form: mother would be the thing given.",
            "māter": "<i>Māter</i> is the subject form. “We” give."
          },
          clues: [
            { say: "“To mother”: the dative, not “of mother”.", eliminates: "mātris" },
            { say: "The roses are given, not mother.", eliminates: "mātrem" }
          ],
          why: "“To mother” is the dative: <i>mātr-</i> + <b>-ī</b>, <b>mātrī</b>. The e of <i>māter</i> drops out, as in <i>patrī</i>." },
        { id: "c12-words-3", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [PRO(true), T(AFTER(n("patriā", "abl", "patria"), "prō")), nf("multa", "acc", "multus", "much, many things"), P(v("fēcimus", "faciō", "we have done"), ".")],
          translation: "We have done much for <b>the country</b>.",
          options: cases(["abl", "acc", "dat", "gen"]), answer: "abl",
          whyNot: {
            acc: "The accusative would be <i>patriam</i>. <i>Prō</i> never takes it.",
            dat: "The dative would be <i>patriae</i>, “to or for the country”, but <i>prō</i> takes the ablative.",
            gen: "The genitive would be <i>patriae</i>, “of the country”. <i>Prō</i> takes the ablative."
          },
          clues: [
            { say: "<i>Prō</i> takes the ablative, never the accusative.", eliminates: "acc" },
            { say: "<b>-ā</b> with a long ā: not <i>patriae</i>.", eliminates: "gen" }
          ],
          why: "<i>Prō</i>, “for”, takes the ablative: <i>prō</i> <b>patriā</b>, “for the country”, with a long ā." },
        { id: "c12-words-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>good</u> doctor helped the girl.”" + GAP_PROMPT,
          words: [n("Medica", "nom", "medicus"), T(A(n("bona", "nom", "bonus"), "Medica")), n("puellam", "acc", "puella"), P(v("iūvit", "iuvō", "helped"), ".")],
          translation: "The <b>good</b> doctor helped the girl.",
          options: forms(["bona", "bonus", "bonam", "bonum"]), answer: "bona",
          whyNot: {
            "bonus": "<i>Bonus</i> is masculine. <i>Medica</i> is a woman doctor: feminine.",
            "bonam": "<i>Bonam</i> would go with <i>puellam</i>: “the good girl”.",
            "bonum": "<i>Bonum</i> is neuter, or the object form. <i>Medica</i> is a feminine subject."
          },
          clues: [
            { say: "<i>Medica</i> is feminine.", eliminates: "bonus" },
            { say: "The doctor is good, not the girl.", eliminates: "bonam" }
          ],
          why: "An adjective copies its noun’s gender, number and case. <i>Medica</i>, a woman doctor, is a feminine subject: <b>bona</b>." },
        { id: "c12-words-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>young man</u> praised Caesar.”" + GAP_PROMPT,
          words: [T(n("Adulēscēns", "nom", "adulēscēns")), n("Caesarem", "acc", "Caesar"), P(v("laudāvit", "laudō", "praised"), ".")],
          translation: "The <b>young man</b> praised Caesar.",
          options: forms(["adulēscēns", "adulēscentem", "adulēscentia", "adulēscentis"]), answer: "adulēscēns",
          whyNot: {
            "adulēscentem": "<i>Adulēscentem</i> is the object form: the young man would be praised.",
            "adulēscentia": "<i>Adulēscentia</i> is “youth”, the time of life, not a young person.",
            "adulēscentis": "<i>Adulēscentis</i> is the genitive, “of the young man”. The young man does the praising: the subject."
          },
          clues: [
            { say: "Caesar is praised; the young man praises: the subject.", eliminates: "adulēscentem" },
            { say: "<i>Adulēscentia</i> is a time of life, not a person.", eliminates: "adulēscentia" }
          ],
          why: "The young man does the praising: the subject, <b>adulēscēns</b>. <i>Adulēscēns, adulēscentis</i> is a young man or a young woman." },
        { id: "c12-words-6", type: "choice", shuffle: true,
          prompt: "Which word means “recently”?",
          options: forms(["nūper", "diū", "numquam", "heri"]), answer: "nūper",
          whyNot: {
            "diū": "<i>Diū</i> means “for a long time”: how long, not when.",
            "numquam": "<i>Numquam</i> means “never”, not “recently”.",
            "heri": "<i>Heri</i> means “yesterday”: one day, not “recently”."
          },
          clues: [
            { say: "<i>Diū</i> is “for a long time”.", eliminates: "diū" },
            { say: "<i>Numquam</i> is “never”.", eliminates: "numquam" }
          ],
          why: "<b>nūper</b>, “recently”: <i>nūper vēnit</i>, “he came recently”. <i>Diū</i> is “for a long time”." },
        { id: "c12-words-7", type: "choice", shuffle: true, gap: true,
          prompt: "“We remained in Asia <u>for a long time</u>.”" + GAP_PROMPT,
          words: [IN(true), AFTER(n("Asiā", "abl", "Asia"), "in"), T(DIU()), P(v("mānsimus", "(re)maneō", "we remained"), ".")],
          translation: "We remained in Asia <b>for a long time</b>.",
          options: forms(["diū", "nūper", "heri", "numquam"]), answer: "diū",
          whyNot: {
            "nūper": "<i>Nūper</i> means “recently”, not “for a long time”.",
            "heri": "<i>Heri</i> means “yesterday”: a day, not “for a long time”.",
            "numquam": "<i>Numquam</i> means “never”. But we did remain: <i>mānsimus</i>."
          },
          clues: [
            { say: "<i>Nūper</i> is “recently”.", eliminates: "nūper" },
            { say: "<i>Heri</i> is a day, not a long time.", eliminates: "heri" }
          ],
          why: "<b>diū</b>, “for a long time”. <i>Mānsimus</i>, from <i>mānsī</i>, is “we remained”." },
        { id: "c12-words-8", type: "choice", shuffle: true, gap: true,
          prompt: "“I do not like <u>harsh</u> words.”" + GAP_PROMPT,
          words: [n("Verba", "acc", "verbum"), T(A(n("acerba", "acc", "acerbus"), "Verba")), NON(), P(v("amō", "amō", "(I) like"), ".")],
          translation: "I do not like <b>harsh</b> words.",
          options: forms(["acerba", "acerbum", "acerbōs", "acerbās"]), answer: "acerba",
          whyNot: {
            "acerbum": "<i>Acerbum</i> is neuter, but one thing. <i>Verba</i> is more than one.",
            "acerbōs": "<i>Acerbōs</i> is masculine. <i>Verbum</i> is neuter.",
            "acerbās": "<i>Acerbās</i> is feminine. <i>Verbum</i> is neuter."
          },
          clues: [
            { say: "<i>Verba</i> is plural: more than one word.", eliminates: "acerbum" },
            { say: "<i>Verbum, verbī</i> is <b>n.</b>", eliminates: "acerbōs" }
          ],
          why: "Find the noun: <i>verba</i>, neuter plural. An adjective copies its noun’s gender, number and case: <b>acerba</b>, like <i>verba</i>." },
        { id: "c12-words-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>beginning</u> of the book is good.”" + GAP_PROMPT,
          words: [T(n("Prīncipium", "nom", "prīncipium")), n("librī", "gen", "liber"), PR(n("bonum", "pred", "bonus"), "Prīncipium", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The <b>beginning</b> of the book is good.",
          options: forms(["prīncipium", "prīncipia", "prīncipiī", "prīncipiō"]), answer: "prīncipium",
          whyNot: {
            "prīncipia": "<i>Prīncipia</i> is more than one. <i>Est</i> and <i>bonum</i> say one.",
            "prīncipiī": "<i>Prīncipiī</i> is the genitive, “of the beginning”. Here the beginning is the subject.",
            "prīncipiō": "<i>Prīncipiō</i> is the dative or the ablative. Here the beginning is the subject."
          },
          clues: [
            { say: "<i>Est</i>, “is”: one beginning.", eliminates: "prīncipia" },
            { say: "The beginning is the subject, not “of the beginning”.", eliminates: "prīncipiī" }
          ],
          why: "Ask what is good: the beginning, the subject, one. <i>Prīncipium, prīncipiī</i> is neuter: its subject form is <b>prīncipium</b>, and <i>bonum</i> agrees." },
        { id: "c12-words-10", type: "choice", shuffle: true, gap: true,
          prompt: "“This <u>year</u> has been good.”" + GAP_PROMPT,
          words: [A(n("Hic", "nom", "hic"), "annus"), T(n("annus", "nom", "annus")), PR(n("bonus", "pred", "bonus"), "annus", "has been"), P(v("fuit", "sum", "has been"), ".")],
          translation: "This <b>year</b> has been good.",
          options: forms(["annus", "annum", "annī", "annō"]), answer: "annus",
          whyNot: {
            "annum": "<i>Annum</i> is the object form. <i>Hic</i> and <i>bonus</i> say nominative.",
            "annī": "<i>Annī</i> is “of the year”, or “years”. <i>Hic</i> and <i>bonus</i> say one, the subject.",
            "annō": "<i>Annō</i> is the dative or the ablative. <i>Hic</i> and <i>bonus</i> say the subject."
          },
          clues: [
            { say: "<i>Hic</i> and <i>bonus</i> are nominative: so is the subject.", eliminates: "annum" },
            { say: "One year, the subject: not “of the year”.", eliminates: "annī" }
          ],
          why: "Ask what has been good: the year, the subject. <i>Hic</i> and <i>bonus</i> are nominative, and so is it: <b>annus</b>." },
        { id: "c12-words-11", type: "choice", shuffle: true,
          prompt: "Which verb means “lose”?",
          options: forms(["āmittō, āmittere", "mittō, mittere", "cadō, cadere", "maneō, manēre"]), answer: "āmittō, āmittere",
          whyNot: {
            "mittō, mittere": "<i>Mittō</i> means “send”. With <b>ā-</b> in front it means “lose”.",
            "cadō, cadere": "<i>Cadō</i> means “fall”, not “lose”.",
            "maneō, manēre": "<i>Maneō</i> means “remain”, not “lose”."
          },
          clues: [
            { say: "<i>Mittō</i> is “send”: look for the one with <b>ā-</b>.", eliminates: "mittō, mittere" },
            { say: "<i>Cadō</i> is “fall”.", eliminates: "cadō, cadere" }
          ],
          why: "<b>āmittō, āmittere, āmīsī, āmissum</b>: “send away, lose”. It is <i>mittō</i> with <b>ā-</b> in front." },
        { id: "c12-words-12", type: "choice", shuffle: true,
          prompt: "<i>creō, creāre, ___, creātum</i>, “create”: which part is missing?",
          options: forms(["creāvī", "creābō", "creāvit", "creābam"]), answer: "creāvī",
          whyNot: {
            "creābō": "<i>Creābō</i> ends in <b>-bō</b>: the future, “I will create”. The third part is the perfect, “I created”, in <b>-ī</b>.",
            "creāvit": "<i>Creāvit</i> is the perfect, but with <b>-it</b>: “he / she / it created”. <i>Creō</i>’s third part is its “I” form, in <b>-ī</b>.",
            "creābam": "<i>Creābam</i> ends in <b>-bam</b>: the imperfect, “I was creating”. The third part is the perfect, “I created”."
          },
          clues: [
            { say: "The third part is the perfect, “I created”, not the future.", eliminates: "creābō" },
            { say: "The third part is the “I” form, not “he / she / it”.", eliminates: "creāvit" }
          ],
          why: "Read the second part: <i>creāre</i>, first family. Almost every verb there has <b>-āvī</b>: <b>creāvī</b>, “I created”. Its stem <i>creāv-</i> makes the three new tenses." },
        { id: "c12-words-13", type: "choice", shuffle: true,
          prompt: "<i>cadō, cadere, ___, cāsūrum</i>, “fall”: which part is missing?",
          options: forms(["cecidī", "cadam", "cecidit", "cēpī"]), answer: "cecidī",
          whyNot: {
            "cadam": "<i>Cadam</i>, with <b>-am</b>, is this family’s future: “I will fall”. The third part is the perfect, “I fell”, in <b>-ī</b>.",
            "cecidit": "<i>Cecidit</i> is the perfect, but with <b>-it</b>: “he / she / it fell”. <i>Cadō</i>’s third part is its “I” form, in <b>-ī</b>.",
            "cēpī": "<i>Cēpī</i>, “I took”, is the third part of <i>capiō</i>, “take”. This entry is <i>cadō</i>, “fall”."
          },
          clues: [
            { say: "<i>Cēpī</i> belongs to <i>capiō</i>.", eliminates: "cēpī" },
            { say: "The third part is the perfect, “I fell”, not the future.", eliminates: "cadam" }
          ],
          why: "In the third family each third part is learned. <i>Cadō</i> doubles its beginning, as <i>dō</i> does: <b>cecidī</b>, “I fell”. Its stem <i>cecid-</i> makes the three new tenses." },
        { id: "c12-words-14", type: "choice", shuffle: true,
          prompt: "<i>āmittō, āmittere, ___, āmissum</i>, “lose”: which part is missing?",
          options: forms(["āmīsī", "āmittam", "āmīsit", "mīsī"]), answer: "āmīsī",
          whyNot: {
            "āmittam": "<i>Āmittam</i>, with <b>-am</b>, is this family’s future: “I will lose”. The third part is the perfect, “I lost”.",
            "āmīsit": "<i>Āmīsit</i> is the perfect, but with <b>-it</b>: “he / she / it lost”. <i>Āmittō</i>’s third part is its “I” form, in <b>-ī</b>.",
            "mīsī": "<i>Mīsī</i>, “I sent”, is the third part of <i>mittō</i>, “send”. Every part of this entry starts with <b>ā-</b>."
          },
          clues: [
            { say: "<i>Mīsī</i> is <i>mittō</i>’s: this verb has <b>ā-</b> in front.", eliminates: "mīsī" },
            { say: "The third part is the “I” form, not “he / she / it”.", eliminates: "āmīsit" }
          ],
          why: "Find the verb inside: <i>āmittō</i> is <i>mittō</i> with <b>ā-</b>. Put <b>ā-</b> on <i>mittō</i>’s third part, <i>mīsī</i>: <b>āmīsī</b>, “I lost”. Its stem makes the three new tenses." }
      ]
    },

    /* ============================ FILE 8 ============================ */
    {
      id: "c12-final", n: 8, title: "Final Files: Chapter 12", notebook: "c12-synopsis",
      blurb: "The whole chapter: six tenses, the thirds, the new words.",
      briefing: [
        { mood: "wave",
          say: "Detective, here are the last files of chapter 12." },
        { mood: "think", show: "recap",
          say: "A <b>synopsis</b> of <i>laudō</i> walks one person through all six tenses: <i>laudat</i>, <i>laudābit</i>, <i>laudābat</i>; <i>laudāvit</i>, <i>laudāverit</i>, <i>laudāverat</i>." },
        { mood: "point", point: "notebook", chart: "c12-synopsis",
          say: "The first three use the present stem, the last three the perfect stem: <i>agit, aget, agēbat</i>; <i>ēgit, ēgerit, ēgerat</i>. See your <b>Notebook</b>." },
        { mood: "point",
          say: "Find the entry, find the stem, read the ending." },
        { mood: "search",
          say: "Fifteen questions. Take your time, and ask the Inspector when you need a hint." }
      ],
      recap: {
        kind: "suspects",
        items: [
          /* (2.15) each card is named by its tense alone: all six are the 3rd person singular, as their English
             says ("3rd singular, future perfect" was a label of three lines on a phone) */
          { k: "pres.3s", label: "Present", meaning: "he / she / it praises", text: "laudat: laudā-, from laudāre" },
          { k: "fut.3s", label: "Future", meaning: "he / she / it will praise", text: "laudābit: -bit" },
          { k: "impf.3s", label: "Imperfect", meaning: "he / she / it was praising", text: "laudābat: -bat" },
          { k: "perf.3s", label: "Perfect", meaning: "he / she / it praised", text: "laudāvit: laudāv-, from laudāvī" },
          { k: "futp.3s", label: "Future perfect", meaning: "he / she / it will have praised", text: "laudāverit: -erit" },
          { k: "plup.3s", label: "Pluperfect", meaning: "he / she / it had praised", text: "laudāverat: -erat" }
        ]
      },
      questions: [
        { id: "c12-fin-1", type: "choice", shuffle: true,
          prompt: "A synopsis of <i>laudō</i>, “he / she / it”: which form fills the empty row?",
          chart: synopsis("A synopsis of <i>laudō</i>: he / she / it", "3s", ["laudat", "laudābit", "laudābat", "laudāvit", "laudāverit", "laudāverat"], "perf",
            { caption: "A synopsis of laudō: he / she / it", verb: "ch01-laudo" }),
          options: forms(["laudāvit", "laudāvī", "laudāvērunt", "laudāvistī"]), answer: "laudāvit",
          whyNot: {
            "laudāvī": "<i>Laudāvī</i> is “I praised”: <b>-ī</b>. Every row is “he / she / it”.",
            "laudāvērunt": "<i>Laudāvērunt</i> is “they praised”: <b>-ērunt</b>. Every row is “he / she / it”.",
            "laudāvistī": "<i>Laudāvistī</i> is “you (sg.) praised”: <b>-istī</b>. Every row is “he / she / it”."
          },
          clues: [
            { say: "Every row is “he / she / it”: the perfect ends in <b>-it</b>.", eliminates: "laudāvī" },
            { say: "<b>-ērunt</b> is “they”.", eliminates: "laudāvērunt" }
          ],
          why: "Count the rows: present, future, imperfect, then the perfect. The perfect’s “he / she / it” is <b>-it</b>: <b>laudāvit</b>, “he / she / it praised”." },
        { id: "c12-fin-2", type: "choice", shuffle: true,
          prompt: "A synopsis of <i>agō</i>, “he / she / it”: which form fills the empty row?",
          chart: synopsis("A synopsis of <i>agō</i>: he / she / it", "3s", ["agit", "aget", "agēbat", "ēgit", "ēgerit", "ēgerat"], "futp",
            { caption: "A synopsis of agō: he / she / it", verb: "ch08-ago" }),
          options: forms(["ēgerit", "ēgerint", "ēgerō", "ēgeris"]), answer: "ēgerit",
          whyNot: {
            "ēgerint": "<i>Ēgerint</i> is “they will have driven”: <b>-nt</b>. Every row is “he / she / it”: <b>-t</b>.",
            "ēgerō": "<i>Ēgerō</i> is “I will have driven”: <b>-ō</b>. Every row is “he / she / it”: <b>-t</b>.",
            "ēgeris": "<i>Ēgeris</i> is “you (sg.) will have driven”: <b>-s</b>. Every row is “he / she / it”: <b>-t</b>."
          },
          clues: [
            { say: "One person, “he / she / it”: <b>-t</b>, not <b>-nt</b>.", eliminates: "ēgerint" },
            { say: "<b>-ō</b> is “I”.", eliminates: "ēgerō" }
          ],
          why: "The empty row is the fifth: the future perfect, on <i>ēg-</i>. Its “he / she / it” is <b>-erit</b>, like <i>erit</i>: <b>ēgerit</b>, “he / she / it will have driven”." },
        { id: "c12-fin-3", type: "choice", shuffle: true,
          prompt: "A synopsis of <i>audiō</i>, “we”: which form fills the empty row?",
          chart: synopsis("A synopsis of <i>audiō</i>: we", "1p", ["audīmus", "audiēmus", "audiēbāmus", "audīvimus", "audīverimus", "audīverāmus"], "plup",
            { caption: "A synopsis of audiō: we", verb: "ch10-audio" }),
          options: forms(["audīverāmus", "audīverātis", "audīveram", "audīverant"]), answer: "audīverāmus",
          whyNot: {
            "audīverātis": "<i>Audīverātis</i> is “you (pl.) had heard”: <b>-tis</b>. Every row is “we”: <b>-mus</b>.",
            "audīveram": "<i>Audīveram</i> is “I had heard”: <b>-m</b>. Every row is “we”: <b>-mus</b>.",
            "audīverant": "<i>Audīverant</i> is “they had heard”: <b>-nt</b>. Every row is “we”: <b>-mus</b>."
          },
          clues: [
            { say: "Every row is “we”: <b>-mus</b>.", eliminates: "audīverātis" },
            { say: "<b>-m</b> alone is “I”.", eliminates: "audīveram" }
          ],
          why: "The last row is the pluperfect, on <i>audīv-</i>. Its “we” is <b>-erāmus</b>, like <i>erāmus</i>: <b>audīverāmus</b>, “we had heard”." },
        { id: "c12-fin-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The young man <u>fled</u> from the field.”" + GAP_PROMPT,
          words: [n("Adulēscēns", "nom", "adulēscēns"), EX(), AFTER(n("agrō", "abl", "ager"), "ex"), T(P(v("fūgit", "fugiō", "fled"), "."))],
          translation: "The young man <b>fled</b> from the field.",
          options: forms(["fūgit", "fugit", "fugiet", "fugiēbat"]), answer: "fūgit",
          whyNot: {
            "fugit": "<i>Fugit</i>, with a short <b>u</b>, is the present, “he flees”. “Fled” has a long <b>ū</b>: <i>fūgit</i>.",
            "fugiet": "<i>Fugiet</i>, with <b>-iet</b>, is the future, “he will flee”. “Fled” is done.",
            "fugiēbat": "<i>Fugiēbat</i> ends in <b>-iēbat</b>: the imperfect, “he was fleeing”, going on. “Fled” is done."
          },
          clues: [
            { say: "The third part is <i>fūgī</i>, with a long <b>ū</b>.", eliminates: "fugit" },
            { say: "“Fled” is done: not <b>-iēbat</b>, “was fleeing”.", eliminates: "fugiēbat" }
          ],
          why: "<i>fugiō, fugere, fūgī</i>: the perfect stem is <b>fūg-</b>, with a long ū. <b>fūgit</b>, “he fled”; <i>fugit</i>, with a short u, “he flees”." },
        { id: "c12-fin-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The doctor <u>had found</u> a cure.”" + GAP_PROMPT,
          words: [n("Medicus", "nom", "medicus"), n("remedium", "acc", "remedium"), T(P(v("invēnerat", "inveniō", "had found"), "."))],
          translation: "The doctor <b>had found</b> a cure.",
          options: forms(["invēnerat", "invēnit", "inveniēbat", "invēnerit"]), answer: "invēnerat",
          whyNot: {
            "invēnit": "<i>Invēnit</i> is the perfect, “he found”. “Had” needs <b>-erat</b>.",
            "inveniēbat": "<i>Inveniēbat</i> ends in <b>-iēbat</b>: the imperfect, “he was finding”, going on. “Had found” is done.",
            "invēnerit": "<i>Invēnerit</i>, with <b>-erit</b>, is the future perfect, “he will have found”. “Had” is <b>-erat</b>."
          },
          clues: [
            { say: "“Had found” is built on <i>invēn-</i>, from <i>invēnī</i>.", eliminates: "inveniēbat" },
            { say: "<b>-erit</b> is “will have”; “had” is <b>-erat</b>.", eliminates: "invēnerit" }
          ],
          why: "“Had found” is the pluperfect: <i>invēn-</i>, from <i>invēnī</i>, and <b>-erat</b>, like <i>erat</i>: <b>invēnerat</b>. With <b>-erit</b> it would be “will have found”." },
        { id: "c12-fin-6", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>have understood</u> my words well.”" + GAP_PROMPT,
          words: [n("Verba", "acc", "verbum"), A(n("mea", "acc", "meus"), "Verba"), BENE(), T(P(v("intellēxistī", "intellegō", "you (sg.) have understood"), "."))],
          translation: "You <b>have understood</b> my words well.",
          options: forms(["intellēxistī", "intellegis", "intellēxistis", "intellegēs"]), answer: "intellēxistī",
          whyNot: {
            "intellegis": "<i>Intellegis</i>, with <b>-is</b> on <i>intelleg-</i>, is the present, “you (sg.) understand”. “Have understood” is done.",
            "intellēxistis": "<i>Intellēxistis</i> is “you (pl.) have understood”: <b>-istis</b>. The prompt says “you (sg.)”.",
            "intellegēs": "<i>Intellegēs</i>, with <b>-ēs</b>, is the future, “you (sg.) will understand”. “Have understood” is done."
          },
          clues: [
            { say: "“Have understood” is built on <i>intellēx-</i>, from <i>intellēxī</i>.", eliminates: "intellegis" },
            { say: "One person: <b>-istī</b>, not <b>-istis</b>.", eliminates: "intellēxistis" }
          ],
          why: "Find the third part, <i>intellēxī</i>: stem <i>intellēx-</i>. One person spoken to, in the perfect, is <b>-istī</b>: <b>intellēxistī</b>, “you (sg.) have understood”." },
        { id: "c12-fin-7", type: "choice", shuffle: true, gap: true,
          prompt: "“I <u>felt</u> love of country.”" + GAP_PROMPT,
          words: [n("Amōrem", "acc", "amor"), n("patriae", "gen", "patria"), T(P(v("sēnsī", "sentiō", "(I) felt"), "."))],
          translation: "I <b>felt</b> love of country.",
          options: forms(["sēnsī", "sentiō", "sēnsit", "sentiam"]), answer: "sēnsī",
          whyNot: {
            "sentiō": "<i>Sentiō</i>, with <b>-iō</b>, is the present, “I feel”. “Felt” is done.",
            "sēnsit": "<i>Sēnsit</i> is “he / she / it felt”: <b>-it</b>. The English says “I”: <b>-ī</b>.",
            "sentiam": "<i>Sentiam</i>, with <b>-iam</b>, is the future, “I will feel”. “Felt” is done."
          },
          clues: [
            { say: "“Felt” is done: the stem of <i>sēnsī</i>.", eliminates: "sentiō" },
            { say: "“I”: <b>-ī</b>, not <b>-it</b>.", eliminates: "sēnsit" }
          ],
          why: "“Felt” is done: the perfect. Its “I” form is the third part itself: <i>sentiō, sentīre, sēnsī</i>, so <b>sēnsī</b>, “I felt”." },
        { id: "c12-fin-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys <u>dragged</u> a friend out of danger.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), n("amīcum", "acc", "amīcus"), EX(), AFTER(n("perīculō", "abl", "perīculum"), "ex"), T(P(v("trāxērunt", "trahō", "dragged"), "."))],
          translation: "The boys <b>dragged</b> a friend out of danger.",
          options: forms(["trāxērunt", "trahunt", "trāxerant", "trāxerint"]), answer: "trāxērunt",
          whyNot: {
            "trahunt": "<i>Trahunt</i>, with <b>-unt</b> on <i>trah-</i>, is the present, “they drag”. “Dragged” is done.",
            "trāxerant": "<i>Trāxerant</i>, with <b>-erant</b>, is the pluperfect, “they had dragged”. “Dragged” is the perfect: <b>-ērunt</b>.",
            "trāxerint": "<i>Trāxerint</i>, with <b>-erint</b>, is the future perfect, “they will have dragged”. “Dragged” is past."
          },
          clues: [
            { say: "“Dragged” is done: the stem of <i>trāxī</i>.", eliminates: "trahunt" },
            { say: "<b>-erant</b> is “had dragged”.", eliminates: "trāxerant" }
          ],
          why: "<i>trahō, trahere, trāxī</i>: <i>trāx-</i> + <b>-ērunt</b>, <b>trāxērunt</b>, “they dragged”. <b>-ērunt</b>, <b>-erant</b>, <b>-erint</b>: mind the look-alikes." },
        { id: "c12-fin-9", type: "choice", shuffle: true, gap: true,
          prompt: "“Mother <u>helped</u> the doctor.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), n("medicum", "acc", "medicus"), T(P(v("iūvit", "iuvō", "helped"), "."))],
          translation: "Mother <b>helped</b> the doctor.",
          options: forms(["iūvit", "iuvat", "iuvābit", "iūverat"]), answer: "iūvit",
          whyNot: {
            "iuvat": "<i>Iuvat</i>, with <b>-at</b> on <i>iuv-</i>, is the present, “she helps”. “Helped” is done.",
            "iuvābit": "<i>Iuvābit</i> has <b>-bi-</b>: the future, “she will help”. “Helped” is done.",
            "iūverat": "<i>Iūverat</i>, with <b>-erat</b>, is the pluperfect, “she had helped”. “Helped” is the perfect: <b>-it</b>."
          },
          clues: [
            { say: "“Helped” is done: the stem of <i>iūvī</i>.", eliminates: "iuvat" },
            { say: "<b>-erat</b> is “had helped”.", eliminates: "iūverat" }
          ],
          why: "<i>iuvō, iuvāre, iūvī, iūtum</i>: <i>iūv-</i> + <b>-it</b>, <b>iūvit</b>, “she helped”. <i>Iuvō</i> is first family, but its third part is not in <b>-āvī</b>." },
        { id: "c12-fin-10", type: "choice", shuffle: true,
          prompt: "What does <i>vīcerāmus</i> mean?",
          options: meanings([["plup.1p", "we had conquered"], ["perf.1p", "we conquered, have conquered"], ["plup.1p/vivo", "we had lived"], ["futp.1p", "we will have conquered"]]), answer: "plup.1p",
          whyNot: {
            "perf.1p": "“We conquered” would be <i>vīcimus</i>, with no <b>-er-</b>. <i>Vīcerāmus</i> has <b>-erāmus</b>: “had”.",
            "plup.1p/vivo": "“We had lived” would be <i>vīxerāmus</i>, with an <b>x</b>, from <i>vīvō</i>.",
            "futp.1p": "“We will have conquered” would be <i>vīcerimus</i>, with <b>-eri-</b>. <i>Vīcerāmus</i> has <b>-erā-</b>."
          },
          clues: [
            { say: "<i>Vīc-</i>, with a <b>c</b>, is from <i>vincō</i>, “conquer”.", eliminates: "plup.1p/vivo" },
            { say: "<b>-erā-</b> is “had”.", eliminates: "futp.1p" }
          ],
          why: "Read stem and ending: <i>vīc-</i>, from <i>vīcī</i> (<i>vincō</i>), and <b>-erāmus</b>, like <i>erāmus</i>: the pluperfect, <b>we had conquered</b>." },
        { id: "c12-fin-11", type: "sentence", shuffle: true, prompt: FORM_PROMPT,
          words: [n("Vēritātem", "acc", "vēritās"), INF("dīcere", "dīcō", "to tell"), NON(), P(VT("potuerant", "possum", "be able", "pluperfect"), ".")],
          translation: "They <b>had</b> not <b>been able</b> to tell the truth.",
          options: cells([["plup.3p", "they had been able"], ["perf.3p", "they have been able"], ["impf.3p", "they were able"], ["futp.3p", "they will have been able"]]), answer: "plup.3p",
          whyNot: {
            "perf.3p": "The perfect would be <i>potuērunt</i>, with <b>-ērunt</b>. <i>Potuerant</i> ends in <b>-erant</b>: “had”.",
            "impf.3p": "The imperfect would be <i>poterant</i>, with no <b>u</b>. <i>Potuerant</i> has <i>potu-</i>, the perfect stem.",
            "futp.3p": "The future perfect would be <i>potuerint</i>, with <b>-erint</b>. <i>Potuerant</i> ends in <b>-erant</b>: “had”."
          },
          clues: [
            { say: "<i>Potu-</i> is the perfect stem: not <i>poterant</i>.", eliminates: "impf.3p" },
            { say: "<b>-erant</b> is “had”; <b>-erint</b> is “will have”.", eliminates: "futp.3p" }
          ],
          why: "Find the stem, <i>potu-</i>, from <i>potuī</i>, and the ending <b>-erant</b>, like <i>erant</i>: the pluperfect’s “they”, <b>3rd plural, pluperfect</b>." },
        { id: "c12-fin-12", type: "choice", shuffle: true, gap: true,
          prompt: "“We have heard the name <u>of Caesar</u>.”" + GAP_PROMPT,
          words: [n("Nōmen", "acc", "nōmen"), T(nf("Caesaris", "gen", "Caesar", "of Caesar")), P(v("audīvimus", "audiō", "we have heard"), ".")],
          translation: "We have heard the name <b>of Caesar</b>.",
          options: forms(["Caesaris", "Caesar", "Caesarī", "Caesarem"]), answer: "Caesaris",
          whyNot: {
            "Caesar": "<i>Caesar</i> is the subject form. “We” have heard.",
            "Caesarī": "<i>Caesarī</i> is the dative, “to Caesar”. Nothing is given to Caesar: the name is his.",
            "Caesarem": "<i>Caesarem</i> is the object form: then Caesar himself would be heard."
          },
          clues: [
            { say: "“Of Caesar”: the genitive, not “to Caesar”.", eliminates: "Caesarī" },
            { say: "The name is heard, not Caesar.", eliminates: "Caesarem" }
          ],
          why: "“Of Caesar” is the genitive: the name belongs to him. On the stem <i>Caesar-</i> the genitive is <b>-is</b>: <b>Caesaris</b>." },
        { id: "c12-fin-13", type: "choice", shuffle: true,
          prompt: "Which form means “they will have come”?",
          options: forms(["vēnerint", "vēnērunt", "vēnerant", "venient"]), answer: "vēnerint",
          whyNot: {
            "vēnērunt": "<i>Vēnērunt</i>, with <b>-ērunt</b>, is the perfect, “they came”. “Will have” is <b>-erint</b>.",
            "vēnerant": "<i>Vēnerant</i>, with <b>-erant</b>, is the pluperfect, “they had come”. “Will have” is <b>-erint</b>.",
            "venient": "<i>Venient</i>, with <b>-ient</b>, is the future, “they will come”: not yet done."
          },
          clues: [
            { say: "<b>-ērunt</b> is “they came”.", eliminates: "vēnērunt" },
            { say: "“Will have come” is built on <i>vēn-</i>, from <i>vēnī</i>.", eliminates: "venient" }
          ],
          why: "<i>vēn-</i> + <b>-erint</b>: <b>vēnerint</b>, “they will have come”. The future perfect goes like <i>erō</i>, but its “they” is <b>-erint</b>, not <b>-erunt</b>." },
        { id: "c12-fin-14", type: "choice", shuffle: true, gap: true,
          prompt: "“We said a few words <u>for the queen</u>.”" + GAP_PROMPT,
          words: [PRO(true), T(AFTER(n("rēgīnā", "abl", "rēgīna"), "prō")), A(n("pauca", "acc", "paucī"), "verba"), n("verba", "acc", "verbum"), P(v("dīximus", "dīcō", "we said"), ".")],
          translation: "We said a few words <b>for the queen</b>.",
          options: forms(["rēgīnā", "rēgīnam", "rēgīnae", "rēgīnīs"]), answer: "rēgīnā",
          whyNot: {
            "rēgīnam": "<i>Rēgīnam</i> is the accusative. <i>Prō</i> takes the ablative.",
            "rēgīnae": "<i>Rēgīnae</i> is “of the queen”, “to or for the queen” or “queens”. <i>Prō</i> takes the ablative.",
            "rēgīnīs": "<i>Rēgīnīs</i> is the dative or ablative of more than one: with <i>prō</i>, “for the queens”."
          },
          clues: [
            { say: "<i>Prō</i> takes the ablative, not the accusative.", eliminates: "rēgīnam" },
            { say: "One queen: not <b>-īs</b>.", eliminates: "rēgīnīs" }
          ],
          why: "<i>Prō</i>, “for, on behalf of”, takes the ablative: <b>rēgīnā</b>, with a long ā." },
        { id: "c12-fin-15", type: "choice", shuffle: true,
          prompt: "Which form means “they learned”?",
          options: forms(["didicērunt", "docuērunt", "dīxērunt", "dūxērunt"]), answer: "didicērunt",
          whyNot: {
            "docuērunt": "<i>Docuērunt</i> is from <i>doceō</i>: “they taught”. “Learned” is <i>discō</i>: <i>didicī</i>.",
            "dīxērunt": "<i>Dīxērunt</i> is from <i>dīcō</i>: “they said”. “Learned” is <i>discō</i>: <i>didicī</i>.",
            "dūxērunt": "<i>Dūxērunt</i> is from <i>dūcō</i>: “they led”. “Learned” is <i>discō</i>: <i>didicī</i>."
          },
          clues: [
            { say: "Learning is <i>discō</i>; <i>doceō</i> is teaching.", eliminates: "docuērunt" },
            { say: "<i>Dūxērunt</i> is from <i>dūcō</i>, “lead”.", eliminates: "dūxērunt" }
          ],
          why: "Find the entry of “learn”: <i>discō, discere, didicī</i>, with a doubled beginning. <i>didic-</i> + <b>-ērunt</b>: <b>didicērunt</b>, “they learned”." }
      ]
    }
  ];

  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["12"] = {
    chapter: 12,
    grade: 7,
    title: "The perfect tenses: <i>laudāvī</i>, <i>laudāveram</i>, <i>laudāverō</i>",
    bookTitle: "The Perfect Active System; Synopsis",
    jobs: JOBS,
    method: [
      { title: "Find the entry", text: "The third part gives the stem: dūxī, dūx-. Not sure? Look the verb up." },
      { title: "Read the ending", text: "On the third part’s stem: -ī, -istī, -it, -imus, -istis, -ērunt: done. -erā-: had. -erō, -eri-: will have." },
      { title: "Which past?", text: "vocāvit called, has called: done. vocābat was calling, used to call: going on." }
    ],
    /* the Notebook's word list: every word of chapter 12, and every older word of the sentences and questions */
    wordList: {
      intro: "Every Latin word of chapter 12, and every older word that the sentences and questions of these case files use, with its full dictionary entry. For a noun: the word, its genitive, its gender (m. = masculine, f. = feminine, n. = neuter) and its meaning. For a describing word: its three forms. For a verb: its principal parts. For a little word like prō: the case it takes.",
      groups: [
        { title: "Chapter 12: verbs (principal parts)", items: [
          { la: "āmittō, āmittere, āmīsī, āmissum", en: "to send away; to lose, to let go" },
          { la: "cadō, cadere, cecidī, cāsūrum", en: "to fall" },
          { la: "creō, creāre, creāvī, creātum", en: "to create" }
        ] },
        { title: "Chapter 12: nouns", items: [
          { la: "adulēscēns, adulēscentis", note: "m.", en: "young man or young woman" },
          { la: "annus, annī", note: "m.", en: "year" },
          { la: "Asia, Asiae", note: "f.", en: "Asia (Minor)" },
          { la: "Caesar, Caesaris", note: "m.", en: "Caesar" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "medicus, medicī (m.); or medica, medicae (f.)", en: "doctor, physician" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "patientia, patientiae", note: "f.", en: "suffering; patience, endurance" },
          { la: "prīncipium, prīncipiī", note: "n.", en: "beginning" }
        ] },
        { title: "Chapter 12: other words", items: [
          { la: "acerbus, acerba, acerbum", en: "harsh, bitter, grievous" },
          { la: "prō (+abl.)", en: "in front of, before, on behalf of, for the sake of, in return for, instead of, for, as (a preposition: it takes the ablative)" },
          { la: "diū", en: "long, for a long time" },
          { la: "nūper", en: "recently" }
        ] }
        ,
        { title: "Older nouns (first declension)", items: [
          { la: "adulēscentia, adulēscentiae", note: "f.", en: "youth, youthfulness, young manhood" },
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "fāma, fāmae", note: "f.", en: "rumor, report; fame, reputation" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "patria, patriae", note: "f.", en: "fatherland, native land, (one’s) country" },
          { la: "pecūnia, pecūniae", note: "f.", en: "money" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "rosa, rosae", note: "f.", en: "rose" },
          { la: "via, viae", note: "f.", en: "way, road, street" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "officium, officiī", note: "n.", en: "duty, service" },
          { la: "perīculum, perīculī", note: "n.", en: "danger, risk" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "remedium, remediī", note: "n.", en: "cure, remedy" },
          { la: "verbum, verbī", note: "n.", en: "word" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "amor, amōris", note: "m.", en: "love" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "cōnsul, cōnsulis", note: "m.", en: "consul" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "timor, timōris", note: "m.", en: "fear" },
          { la: "vēritās, vēritātis", note: "f.", en: "truth" }
        ] },
        { title: "Older describing words and pronouns", items: [
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "meus, mea, meum", en: "my" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "novus, nova, novum", en: "new; strange" },
          { la: "paucī, paucae, pauca", en: "(usually pl.) few, a few" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" },
          { la: "vester, vestra, vestrum", en: "your, yours (more than one person’s)" },
          { la: "ego, meī", en: "I (more than one: <i>nōs</i>, we; <i>mē</i>, me)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "cēnō, cēnāre, cēnāvī, cēnātum", en: "to dine" },
          { la: "discō, discere, didicī", en: "to learn (only three principal parts)" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "dūcō, dūcere, dūxī, ductum", en: "to lead; to consider, to regard; to prolong" },
          { la: "faciō, facere, fēcī, factum", en: "to make, to do, to accomplish" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "gerō, gerere, gessī, gestum", en: "to carry; to carry on, to manage, to conduct, to wage, to accomplish, to perform" },
          { la: "intellegō, intellegere, intellēxī, intellēctum", en: "to understand" },
          { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, to find, to discover" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "sentiō, sentīre, sēnsī, sēnsum", en: "to feel, to perceive, to think, to experience, to sense" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "trahō, trahere, trāxī, tractum", en: "to draw (pull), to drag; to derive, to acquire" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vincō, vincere, vīcī, victum", en: "to conquer, to overcome" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "bene", en: "well, satisfactorily, quite" },
          { la: "crās", en: "tomorrow" },
          { la: "ex (or) ē", note: "preposition (takes the ablative)", en: "out of, from, from within; by reason of, on account of" },
          { la: "heri", en: "yesterday" },
          { la: "in", note: "preposition (takes the ablative here)", en: "in, on" },
          { la: "nōn", en: "not" },
          { la: "numquam", en: "never" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
