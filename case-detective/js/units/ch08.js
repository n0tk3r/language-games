/*!
 * Case Detective: the case files of Wheelock's chapter 8 (6th grade, Latin IA), unit "8".
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["8"] and has no other effect. The game loads it when a
 * player's casebook opens chapter 8 (js/courses.js lists it, with its add-ons js/units/ch08t.js and ch08l.js).
 *
 * Strings named say / right / wrong / why / prompt / translation / hook / en (of the word list) / title (of
 * the unit, of a word-list group and of a question's chart), and the texts in whyNot, may contain the inline
 * tags <b>, <i> and <u> only. Everything else is plain text: file titles and blurbs, the method, recap items,
 * option labels and subs, choices, a word's g and tag, a word-list note, a chart row.
 *
 * Shape: the unit shape of js/units/ch05.js, ch06.js and ch07.js. Everything not listed there is as in CD_DATA
 * (see the header of js/data.js):
 *
 * CD_UNITS["8"] = {
 *   chapter: 8, grade: 6, title, bookTitle,      // bookTitle: Wheelock's own chapter title
 *   jobs:     { pred }   the predicate nominative, exactly as js/units/ch04.js defines it (c8-jobs-8 asks it)
 *   method:   [{ title, text }] x3,
 *   (no charts of its own: the Notebook's charts of agō are the game's, in js/charts-cd.js; a beat of c8-third,
 *   c8-future and c8-final points there)
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c8-third    1  the third family of verbs, agō, agere: the family from the infinitive (agere against
 *                    docēre), the stem ag- (the book's age-), the present, the orders (dūc), the infinitive
 *     c8-future   2  the third family's future (agam, agēs, aget) against its present and its imperfect
 *                    (-ēbā-); dūcet against docet; with a training case on scrībet
 *     c8-prep     3  the little words and their cases: ad with the accusative, ex or ē with the ablative, and
 *                    in, dē, sine, post, propter and sub
 *     c8-jobs     4  the jobs of the cases with the new verbs and nouns: -is and -ēs in a noun and in a verb;
 *                    grātiās agere with the dative; doceō with the accusative; the full entry of laus
 *     c8-final    5  the year's review, chapters 1 to 8: the jobs, three tenses, three families; the entries
 *                    and principal parts of chapter 8's words; one question with a chart (the future of trahō)
 *   ]
 * }
 * "Say It in English" (c8-say, file 6, add-on "8t") and "Say It in Latin" (c8-lat, file 7, add-on "8l") come
 * after these; then the "Every noun" (c8-nouns, 8) and "Every verb" (c8-verbs, 9) files, which the game makes.
 *
 * Words: chapters 1 to 8 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter, and every word-list entry is its full dictionary entry. Every Latin card and every Latin word of a
 * text is a real form of a word of chapters 1 to 8, macrons as the book prints them; only a card that shows a
 * stem or a base (dūc-, frātr-, with its hyphen) may be a piece and not a word. Verbs: the present, imperfect
 * and future, the imperative and the infinitive of the first, second and third conjugations, sum and possum;
 * a perfect only inside a dictionary entry or as one of its parts (scrīpsī, vīcī). Wheelock's four short
 * orders dīc, dūc, fac, fer are named once, in the why of c8-third-6; only dūc (of dūcō) is used.
 * grātiās agere: both of its words have the lemma "grātiās agere", the idiom's own headword; grātiās has no
 * role of its own (r: null), and the one thanked is dative.
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A job card, and a card
 * that names a case, has the key of the case, or of the job "pred"; the card “Verb” has the key "verb". A card
 * that names a tense has the key of the tense: pres, impf, fut. A card that names a person, number and tense,
 * or gives the English of one form, has the key of that cell ("fut.3s": the cell keys of js/verbdrill.js).
 * A verb that is itself the question (VT below) shows its dictionary meaning only on a tap (“write”), so the
 * tap never tells the tense or the person; its tag, shown after the answer, names the tense.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js. Tags: "describes X" (a describing word and its
 * noun), "says what X is / are / was" (a predicate nominative and its subject), "many things" (multa with no
 * noun), "infinitive", "after X" (a noun after one of the little words ad, ex, ē, in, dē, post, propter,
 * sub), and the tense of a verb that is the question.
 * A question's chart (c8-fin-14): the shape of the Every verb file's chart questions (js/verbdrill.js): a title,
 * its caption (the title as plain text), the tense, the verb's id, and six rows 1st singular to 3rd plural, each
 * with who, label and form; one row is empty (gap: true), and its form is the right card. The wrong cards are
 * forms outside the chart, as the drill's are.
 * (2.13.4) The alibis (whyNot) and case notes (why) teach the step and the rule, not the answer alone.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* the meaning of each noun and describing word: shown when a word is tapped, so it never tells the case */
  var LEX = {
    "ager": "field, farm", "agricola": "farmer", "amīcus": "friend", "carmen": "song, poem", "Cicerō": "Cicero",
    "cīvitās": "state", "cōpia": "supply, abundance", "cōpiae": "troops, supplies", "discipulus": "student, pupil",
    "dōnum": "gift", "fīlia": "daughter", "fīlius": "son", "frāter": "brother", "īra": "anger",
    "labor": "labor, work, toil", "liber": "book", "lībertās": "liberty", "litterae": "a letter (that is sent), literature",
    "magister": "teacher", "nōmen": "name", "patria": "country, fatherland", "pāx": "peace", "pecūnia": "money",
    "philosophia": "philosophy", "poēta": "poet", "porta": "gate", "puella": "girl", "puer": "boy",
    "ratiō": "reason, judgment; reckoning", "rēgīna": "queen", "rēx": "king", "rosa": "rose",
    "scrīptor": "writer, author", "soror": "sister", "victōria": "victory", "virtūs": "courage, virtue", "vīta": "life",
    "bonus": "good, kind", "magnus": "great, big", "meus": "my", "multus": "much, many", "novus": "new, strange",
    "parvus": "small, little", "pulcher": "beautiful", "vester": "your (pl.)"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun or describing word */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** an infinitive, with its meaning (“to learn”) and its tag */
  function INF(form, lemma, gloss) { return { w: form, r: "verb", lemma: lemma, g: gloss, tag: "infinitive" }; }
  /** the verb that is the question: its dictionary meaning only, and its tense as the tag after the answer */
  function VT(form, lemma, meaning, tense) { return { w: form, r: "verb", lemma: lemma, g: meaning, t: true, tag: tense }; }
  /** a word without a case of its own to find (an adverb, a little word, "never") */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }
  /** a describing word: its label names the noun it goes with */
  function A(word, noun) { word.tag = "describes " + noun; return word; }
  /** a predicate nominative: its label names the subject and the verb (“says what Rosae are”) */
  function PR(word, subject, be) { word.tag = "says what " + subject + " " + be; return word; }
  function AD() { return x("ad", "ad", "to, up to, near to"); }
  function EX(capital) { return x(capital ? "Ex" : "ex", "ex", "out of, from"); }
  /** ē, the form of ex before a consonant: its headword is ex */
  function E() { return x("ē", "ex", "out of, from"); }
  function IN() { return x("in", "in", "in, on"); }
  function DE() { return x("dē", "dē", "down from, about"); }
  function SUB() { return x("sub", "sub", "under, up under, close to"); }
  function POST(capital) { return x(capital ? "Post" : "post", "post", "after, behind"); }
  function PROPTER(capital) { return x(capital ? "Propter" : "propter", "propter", "because of, on account of"); }
  function CRAS(capital) { return x(capital ? "Crās" : "crās", "crās", "tomorrow"); }
  function TUM(capital) { return x(capital ? "Tum" : "tum", "tum", "then, at that time"); }
  function DUM(capital) { return x(capital ? "Dum" : "dum", "dum", "while"); }
  function NUMQUAM() { return x("numquam", "numquam", "never"); }
  function TAMEN() { return x("tamen", "tamen", "nevertheless, still"); }
  /** grātiās of grātiās agere, “to thank”: the thanks that are given */
  function GRATIAS() { return x("grātiās", "grātiās agere", "thanks"); }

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
  /* the jobs under the names the class uses; the case is the second line (as js/units/ch03.js) */
  var JOB_NAME = { nom: "Subject", gen: "Possession", dat: "Indirect object", acc: "Direct object", abl: "By, with, from", voc: "Direct address", pred: "Predicate nominative" };
  function jobs(keys) { return keys.map(function (k) { return { k: k, label: JOB_NAME[k], sub: CASE_NAME[k] }; }); }
  /* the case alone: in the file on the little words, which asks the case each one takes */
  function cases(keys) { return keys.map(function (k) { return { k: k, label: CASE_NAME[k] }; }); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* the three tenses, each with the English of the verb asked (en: { pres, impf, fut }) */
  var TENSE = { pres: "Present", impf: "Imperfect", fut: "Future" };
  function tenses(en) { return ["pres", "impf", "fut"].map(function (k) { return { k: k, label: TENSE[k], sub: en[k] }; }); }
  /* a cell: "fut.3s" -> "3rd singular, future" (the person, the number and the tense, short enough for a card) */
  var PERSON = { "1": "1st", "2": "2nd", "3": "3rd" }, NUMBER = { s: "singular", p: "plural" };
  var TENSE_LOW = { pres: "present", impf: "imperfect", fut: "future" };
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
  var FORM_PROMPT = "What is the highlighted verb?";
  var JOB_PROMPT = "What job does the highlighted word do?";
  var CASE_PROMPT = "What case is the highlighted word?";
  var GAP_PROMPT = " Which form fills the gap?";

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c8-third", n: 1, title: "The Third Family: agō, agere",
      blurb: "docēre or agere? A third family of verbs, in the present.",
      briefing: [
        { mood: "wave",
          say: "Chapter 8 brings a <b>third family</b> of verbs. Its model is <i>agō, agere</i>, “drive, lead, do”." },
        { mood: "point", show: "recap",
          say: "Look at the infinitive. <i>Docēre</i> has a long <b>ē</b>: second family, like <i>monēre</i>. <i>Agere</i> has a short <b>e</b>: third family. Take off all of <b>-ere</b>: <i>ag-</i> is left for the endings. (Your book writes the stem <i>age-</i>: the same forms come out.)" },
        { mood: "think",
          say: "The present: <i>agō, agis, agit, agimus, agitis, agunt</i>. An <b>i</b> before the ending, a <b>u</b> before <b>-nt</b>." },
        { mood: "point", point: "notebook", chart: "c08-imperative",
          say: "Orders: <i>age</i> to one person, <i>agite</i> to more. <i>Dūcō</i> has a short order: <i>dūc</i>, “lead!” The orders of all three families are in your <b>Notebook</b>." },
        { mood: "search", say: "Let’s sort the families. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: {
        kind: "endings",
        items: [
          { ending: "-ēre", k: "verb", number: "infinitive", example: "docēre", meaning: "to teach: 2nd conjugation, stem docē-", hook: "A long ē: the second family." },
          { ending: "-ere", k: "verb", number: "infinitive", example: "agere", meaning: "to drive: 3rd conjugation, ag- (your book: age-)", hook: "A short e: the third family." }
        ]
      },
      questions: [
        { id: "c8-third-1", type: "choice", shuffle: true,
          prompt: "Which verb is in the <b>third</b> family, like <i>agō, agere</i>?",
          options: forms(["scrībō, scrībere", "doceō, docēre", "dēmōnstrō, dēmōnstrāre", "videō, vidēre"]), answer: "scrībō, scrībere",
          whyNot: {
            "doceō, docēre": "<i>Docēre</i> has a long <b>ē</b>: the second family, like <i>monēre</i>. The third family has a short e.",
            "dēmōnstrō, dēmōnstrāre": "<i>Dēmōnstrāre</i> ends in <b>-āre</b>: the first family, like <i>laudāre</i>. The third family’s infinitive ends in <b>-ere</b>, with a short e.",
            "videō, vidēre": "<i>Vidēre</i> has a long <b>ē</b>: the second family, like <i>monēre</i>. The third family has a short e."
          },
          clues: [
            { say: "The third family’s infinitive ends in <b>-ere</b> with a short e, not <b>-ēre</b>.", eliminates: "doceō, docēre" },
            { say: "<b>-āre</b> is the first family.", eliminates: "dēmōnstrō, dēmōnstrāre" }
          ],
          why: "Read the infinitive, the second part. A short <b>-ere</b> is the third family, <b>-ēre</b> the second, <b>-āre</b> the first. So <b>scrībō, scrībere</b> is third, like <i>agere</i>." },
        { id: "c8-third-2", type: "choice", shuffle: false,
          prompt: "<i>dūcō, dūcere</i>: take off all of <b>-ere</b> from <i>dūcere</i>. What is left for the endings?",
          options: forms(["dūcere-", "dūcer-", "dūc-", "dūcō-"]), answer: "dūc-",
          whyNot: {
            "dūcere-": "That is the whole infinitive, with nothing taken off. Take off all of <b>-ere</b>.",
            "dūcer-": "Only the last <b>e</b> is gone. Take off all three letters, <b>-ere</b>.",
            "dūcō-": "The endings go on the infinitive without <b>-ere</b>, not on the first part, <i>dūcō</i>."
          },
          clues: [
            { say: "The endings go on the second part, the infinitive, without its ending.", eliminates: "dūcō-" },
            { say: "Take off all of <b>-ere</b>, not just the <b>-e</b>.", eliminates: "dūcer-" }
          ],
          why: "In the third family, take all of <b>-ere</b> off the infinitive: <b>dūc-</b>. The endings go on it: <i>dūcō</i>, <i>dūcis</i>. Your book writes <i>dūce-</i>: its e turns into i (<i>dūcit</i>) or u (<i>dūcunt</i>)." },
        { id: "c8-third-3", type: "choice", shuffle: true,
          prompt: "Which form means “they lead”?",
          options: forms(["dūcunt", "dūcent", "dūcit", "dūcēbant"]), answer: "dūcunt",
          whyNot: {
            "dūcent": "<i>Dūcent</i> is the future, “they will lead”. It looks like <i>monent</i>, but <i>dūcere</i> is the third family.",
            "dūcit": "<i>Dūcit</i> ends in <b>-t</b>: “he / she / it leads”, one person. “They” ends in <b>-nt</b>.",
            "dūcēbant": "<i>Dūcēbant</i> has <b>-ēbā-</b>: the imperfect, “they were leading”. “They lead” is the present, with no sign."
          },
          clues: [
            { say: "In the third family “they” ends in <b>-unt</b> in the present.", eliminates: "dūcent" },
            { say: "<b>-nt</b> means “they”.", eliminates: "dūcit" }
          ],
          why: "“They lead” is the present. In the third family the present has a <b>u</b> before <b>-nt</b>, the future an e (<i>dūcent</i>): <i>dūc-</i> + <b>-unt</b>, <b>dūcunt</b>." },
        { id: "c8-third-4", type: "sentence", shuffle: true, prompt: FORM_PROMPT,
          words: [n("Fīliae", "nom", "fīlia"), A(n("meae", "nom", "meus"), "fīliae"), n("nōmina", "acc", "nōmen"), n("rēgum", "gen", "rēx"), P(VT("discunt", "discō", "learn", "present"), ".")],
          translation: "My daughters <b>learn</b> the names of the kings.",
          options: cells([["pres.3p", "they learn"], ["fut.3p", "they will learn"], ["pres.3s", "he / she / it learns"], ["impf.3p", "they were learning"]]), answer: "pres.3p",
          whyNot: {
            "fut.3p": "The future would be <i>discent</i>, with an e before <b>-nt</b>. <i>Discunt</i> has a u: the present.",
            "pres.3s": "One person would be <i>discit</i>, with <b>-t</b>. <b>-nt</b> means “they”.",
            "impf.3p": "The imperfect would be <i>discēbant</i>, with <b>-ēbā-</b>. <i>Discunt</i> has no sign."
          },
          clues: [
            { say: "In this family a <b>u</b> before <b>-nt</b> is the present. The future has an e.", eliminates: "fut.3p" },
            { say: "<b>-nt</b>: more than one daughter.", eliminates: "pres.3s" }
          ],
          why: "Read the letter before <b>-nt</b>: in the third family a <b>u</b> is the present, an e the future. <i>disc-</i> + <b>-unt</b>: <b>discunt</b>, “they learn”." },
        { id: "c8-third-5", type: "choice", shuffle: true, gap: true,
          prompt: "“My sister <u>is writing</u> a letter.”" + GAP_PROMPT,
          words: [n("Soror", "nom", "soror"), A(n("mea", "nom", "meus"), "soror"), n("litterās", "acc", "litterae"), T(P(v("scrībit", "scrībō", "is writing"), "."))],
          translation: "My sister <b>is writing</b> a letter.",
          options: forms(["scrībit", "scrībet", "scrībunt", "scrībēbat"]), answer: "scrībit",
          whyNot: {
            "scrībet": "<i>Scrībet</i> has an e before <b>-t</b>: the future, “he / she / it will write”. “Is writing” is happening now.",
            "scrībunt": "<i>Scrībunt</i> ends in <b>-nt</b>: “they write”. One sister writes: <b>-t</b>.",
            "scrībēbat": "<i>Scrībēbat</i> has <b>-ēbā-</b>: the imperfect, “he / she / it was writing”. The English says “is writing”."
          },
          clues: [
            { say: "“Is writing” is the present: here an <b>i</b> before <b>-t</b>.", eliminates: "scrībet" },
            { say: "One sister: <b>-t</b>.", eliminates: "scrībunt" }
          ],
          why: "“Is writing” is the present. The third family has an <b>i</b> before <b>-t</b>: <b>scrībit</b>. With an e, <i>scrībet</i>, it would be the future." },
        { id: "c8-third-6", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Lead (sg.)</u> the boys to the field!”" + GAP_PROMPT,
          words: [T(v("Dūc", "dūcō", "lead!")), n("puerōs", "acc", "puer"), AD(), P(n("agrum", "acc", "ager", { tag: "after ad" }), "!")],
          translation: "<b>Lead</b> the boys to the field!",
          options: forms(["dūc", "dūcite", "dūcis", "dūcere"]), answer: "dūc",
          whyNot: {
            "dūcite": "<i>Dūcite</i> is an order to more than one person. “Lead (sg.)” speaks to one.",
            "dūcis": "<i>Dūcis</i> is a statement, “you (sg.) lead”. An order has no <b>-s</b>.",
            "dūcere": "<i>Dūcere</i> is the infinitive, “to lead”. An order is not “to”."
          },
          clues: [
            { say: "One person: the singular order.", eliminates: "dūcite" },
            { say: "An order has no <b>-s</b> at the end.", eliminates: "dūcis" }
          ],
          why: "One person is told, and <i>dūcō</i>’s order to one is short: <b>dūc</b>, “lead!”, with no e. Your book has four short orders: <i>dīc</i>, <i>dūc</i>, <i>fac</i>, <i>fer</i>. The other three verbs come later." },
        { id: "c8-third-7", type: "choice", shuffle: true, gap: true,
          prompt: "“Pupils, <u>write</u> your names!”" + GAP_PROMPT,
          words: [P(n("Discipulī", "voc", "discipulus"), ","), T(v("scrībite", "scrībō", "write!")), n("nōmina", "acc", "nōmen"), P(A(n("vestra", "acc", "vester"), "nōmina"), "!")],
          translation: "Pupils, <b>write</b> your names!",
          options: forms(["scrībite", "scrībitis", "scrībe", "scrībere"]), answer: "scrībite",
          whyNot: {
            "scrībitis": "<i>Scrībitis</i> is a statement, “you (pl.) write”. Here the order to more than one ends in <b>-ite</b>.",
            "scrībe": "<i>Scrībe</i> is an order to one person. Here many pupils are told.",
            "scrībere": "<i>Scrībere</i> is the infinitive, “to write”. The pupils are spoken to and told what to do: an order."
          },
          clues: [
            { say: "Here an order to more than one ends in <b>-ite</b>, not <b>-itis</b>.", eliminates: "scrībitis" },
            { say: "The pupils are many.", eliminates: "scrībe" }
          ],
          why: "The pupils are told to write: an order to more than one, <i>scrīb-</i> + <b>-ite</b>, <b>scrībite</b>. To one person: <i>scrībe</i>. <i>Scrībitis</i> only says what they do." },
        { id: "c8-third-8", type: "choice", shuffle: true, gap: true,
          prompt: "“We can <u>overcome</u> great toil.”" + GAP_PROMPT,
          words: [A(n("Magnum", "acc", "magnus"), "labōrem"), n("labōrem", "acc", "labor"), T(INF("vincere", "vincō", "to overcome")), P(v("possumus", "possum", "we can"), ".")],
          translation: "We can <b>overcome</b> great toil.",
          options: forms(["vincere", "vincimus", "vince", "vincēmus"]), answer: "vincere",
          whyNot: {
            "vincimus": "<i>Vincimus</i> is “we overcome”. <i>Possumus</i> already says “we”: it needs an infinitive.",
            "vince": "<i>Vince</i> is an order to one person, “overcome!”. <i>Possumus</i> needs an infinitive, “to overcome”.",
            "vincēmus": "<i>Vincēmus</i> is the future, “we will overcome”. <i>Possumus</i> already says “we”: it needs an infinitive."
          },
          clues: [
            { say: "After <i>possumus</i> comes the infinitive, “to …”.", eliminates: "vincimus" },
            { say: "This verb’s infinitive ends in <b>-ere</b>.", eliminates: "vince" }
          ],
          why: "<i>Possumus</i>, “we can”, needs an infinitive: <b>vincere</b>, “to overcome”. The third family’s infinitive ends in <b>-ere</b>, with a short e." },
        { id: "c8-third-9", type: "choice", shuffle: false,
          prompt: "<i>vincō, vincere, vīcī, victum</i>: which part tells you the family?",
          options: forms(["vincō", "vincere", "vīcī", "victum"]), answer: "vincere",
          whyNot: {
            "vincō": "<i>Vincō</i> ends in <b>-ō</b> like <i>laudō</i>: the first part cannot tell the first family from the third. The infinitive can.",
            "vīcī": "The third part is for tenses of later chapters. The family shows in the infinitive.",
            "victum": "The fourth part is for tenses of later chapters. The family shows in the infinitive."
          },
          clues: [
            { say: "Every family’s first part ends in <b>-ō</b>.", eliminates: "vincō" },
            { say: "The family shows in the infinitive, the part that ends in <b>-re</b>.", eliminates: "victum" }
          ],
          why: "The second part, the infinitive, tells the family: <b>vincere</b>, with a short e, is the third family, like <i>agere</i>. <i>Laudāre</i> is the first, <i>monēre</i> the second." },
        { id: "c8-third-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Frāter", "nom", "frāter"), A(n("meus", "nom", "meus"), "frāter"), T(n("sorōrī", "dat", "soror")), n("librum", "acc", "liber"), P(v("dēmōnstrat", "dēmōnstrō", "shows"), ".")],
          translation: "My brother shows a book <b>to his sister</b>.",
          options: jobs(["dat", "gen", "abl", "acc"]), answer: "dat",
          whyNot: {
            gen: "<i>Sorōrī</i> ends in <b>-ī</b> like <i>amīcī</i>, “of the friend”. But “of the sister” is <i>sorōris</i>.",
            abl: "There is no little word like <i>in</i> or <i>ex</i>, and the ablative would be <i>sorōre</i>.",
            acc: "The book gets the action: <i>librum</i>. The accusative would be <i>sorōrem</i>."
          },
          clues: [
            { say: "“Of the sister” would be <i>sorōris</i>, with <b>-is</b>.", eliminates: "gen" },
            { say: "<i>Librum</i> gets the action: the book is shown.", eliminates: "acc" }
          ],
          why: "Ask who receives the book: his sister. Who receives is dative, and the third declension’s dative singular ends in <b>-ī</b>: <b>sorōrī</b>." }
      ]
    },

    /* ============================ FILE 2 ============================ */
    {
      id: "c8-future", n: 2, title: "Present or Future?",
      blurb: "agit or aget? agunt or agent? One letter tells now from later.",
      briefing: [
        { mood: "wave",
          say: "The third family makes its future its own way: no <b>-bi-</b>! <i>Agam, agēs, aget, agēmus, agētis, agent</i>: “I will drive”, and so on." },
        { mood: "point", point: "notebook", chart: "c08-future",
          say: "Compare: <i>laudābit</i>, <i>monēbit</i>, but <i>aget</i>. All three futures stand side by side in your <b>Notebook</b>." },
        { mood: "think", show: "recap",
          say: "So in this family read the vowel before the ending. <b>i</b>: the present, <i>agit</i>. <b>e</b> or <b>ē</b>: the future, <i>aget</i>, <i>agēs</i>. And <i>agam</i>, with an <b>a</b>, is a future too: the present is <i>agō</i>." },
        { mood: "point",
          say: "The imperfect is the easy one: <b>-ēbā-</b>, <i>agēbam</i>, <i>agēbat</i>. Present, imperfect and future together are the <b>present system</b>: all three are made from the present stem, <i>ag-</i>." },
        { mood: "search",
          say: "One more trap: <i>docet</i> has an e too, but <i>docēre</i> is the second family, so <i>docet</i> is the present. Now watch my method on a training case." }
      ],
      recap: {
        kind: "suspects",
        items: [
          { k: "pres.3s", label: "3rd singular, present", meaning: "he / she / it writes", text: "scrībit: an i before -t" },
          { k: "impf.3s", label: "3rd singular, imperfect", meaning: "he / she / it was writing", text: "scrībēbat: -ēbā-" },
          { k: "fut.3s", label: "3rd singular, future", meaning: "he / she / it will write", text: "scrībet: an e before -t" }
        ]
      },
      training: {
        id: "c8-future-training",
        title: "Training case: scrībit or scrībet?",
        words: [
          CRAS(true),
          n("frāter", "nom", "frāter"),
          A(n("meus", "nom", "meus"), "frāter"),
          n("librum", "acc", "liber"),
          A(n("novum", "acc", "novus"), "librum"),
          P(VT("scrībet", "scrībō", "write", "future"), ".")
        ],
        translation: "Tomorrow my brother <b>will write</b> a new book.",
        suspects: cells([["pres.3s", "he / she / it writes"], ["impf.3s", "he / she / it was writing"], ["fut.3s", "he / she / it will write"]]),
        steps: [
          { id: "meet", kind: "say", mood: "point",
            say: "Our mystery word is <b>scrībet</b>. Three suspects: “writes”, “was writing” or “will write”." },
          { id: "sign", kind: "pick", mood: "think", eliminates: "impf.3s",
            say: "Cover <i>scrīb-</i> at the front and the ending <b>-t</b> at the back. Is <b>-ēbā-</b> between them?",
            choices: [{ label: "No", correct: true }, { label: "Yes" }],
            right: "Right: no <b>-ēbā-</b>, so it is not the imperfect, <i>scrībēbat</i>. One suspect ruled out!",
            wrong: "Look again: between <i>scrīb-</i> and <b>-t</b> there is only an <b>e</b>. The imperfect would be <i>scrībēbat</i>." },
          { id: "vowel", kind: "pick", mood: "think", eliminates: "pres.3s",
            say: "Now the vowel before <b>-t</b>: an i or an e?",
            choices: [{ label: "An e: the future", correct: true }, { label: "An i: the present" }],
            right: "Yes, an <b>e</b>: <i>scrībet</i>. The present would be <i>scrībit</i>, with an i. Another suspect ruled out!",
            wrong: "Look at the letter before the <b>-t</b>: it is an <b>e</b>. <i>Scrībit</i>, with an i, would be the present." },
          { id: "when", kind: "tap", mood: "search", target: 0, reveal: [0],
            say: "A good detective checks the rest of the story too. Tap the word that tells <b>when</b>.",
            right: "<b>Crās</b>, “tomorrow”. That fits the future.",
            wrong: "That word does not tell when. Try the first word of the sentence." },
          { id: "verdict", kind: "answer", mood: "proud", answer: "fut.3s", reveal: [5],
            say: "Only one suspect is left. What is <b>scrībet</b>?",
            right: "Case closed! <b>scrībet</b> is 3rd singular, future: tomorrow my brother <b>will write</b> a new book.",
            wrong: "That suspect has been ruled out. Pick the one still standing." }
        ],
        outro: { mood: "proud", say: "That is my method for the third family: no <b>-ēbā-</b>? Then read the vowel. <b>i</b> is now, <b>e</b> is later. And <i>scrībam</i>, <i>agam</i>: an <b>a</b> in “I”, still the future. Now you try!" }
      },
      questions: [
        { id: "c8-future-1", type: "choice", shuffle: true,
          prompt: "Which form means “he / she / it will lead”?",
          options: forms(["dūcet", "dūcit", "dūcēbat", "dūcent"]), answer: "dūcet",
          whyNot: {
            "dūcit": "<i>Dūcit</i> has an <b>i</b>: the present, “he / she / it leads”. The future has an e.",
            "dūcēbat": "<i>Dūcēbat</i> has <b>-ēbā-</b>: the imperfect, “he / she / it was leading”. “Will lead” is the future.",
            "dūcent": "<i>Dūcent</i> is the future too, but <b>-nt</b> means “they”."
          },
          clues: [
            { say: "“Will” in the third family: an <b>e</b> before <b>-t</b>, not an i.", eliminates: "dūcit" },
            { say: "One person: <b>-t</b>, not <b>-nt</b>.", eliminates: "dūcent" }
          ],
          why: "“Will” is the future. The third family’s future has no <b>-bi-</b>: it puts an <b>e</b> before <b>-t</b>. So <i>dūc-</i> + <b>-et</b> is <b>dūcet</b>, “he / she / it will lead”." },
        { id: "c8-future-2", type: "choice", shuffle: true,
          prompt: "What does <i>agēs</i> mean?",
          options: meanings([["fut.2s", "you (sg.) will drive"], ["pres.2s", "you (sg.) drive"], ["impf.2s", "you (sg.) were driving"], ["fut.2p", "you (pl.) will drive"]]), answer: "fut.2s",
          whyNot: {
            "pres.2s": "“You (sg.) drive” would be <i>agis</i>, with an <b>i</b>. <i>Agēs</i> has an <b>ē</b>: the future.",
            "impf.2s": "“You (sg.) were driving” would be <i>agēbās</i>, with <b>-ēbā-</b>. <i>Agēs</i> has no <b>-ēbā-</b>.",
            "fut.2p": "“You (pl.) will drive” would be <i>agētis</i>, with <b>-tis</b>. A lone <b>-s</b> is one person."
          },
          clues: [
            { say: "In this family an <b>ē</b> before <b>-s</b> is the future. The present has an i.", eliminates: "pres.2s" },
            { say: "A lone <b>-s</b> is one person.", eliminates: "fut.2p" }
          ],
          why: "No <b>-ēbā-</b>, so read the vowel before <b>-s</b>: in the third family <b>ē</b> is the future, i the present (<i>agis</i>). So <b>agēs</b> is “you (sg.) will drive”." },
        { id: "c8-future-3", type: "choice", shuffle: false,
          prompt: "Which tense is <i>agam</i>?",
          options: tenses({ pres: "I drive, am driving", impf: "I was driving, used to drive", fut: "I will drive" }), answer: "fut",
          whyNot: {
            pres: "The present’s “I” ends in <b>-ō</b>: <i>agō</i>. <i>Agam</i> is not the present.",
            impf: "The imperfect would be <i>agēbam</i>, with <b>-ēbā-</b>. <i>Agam</i> has no <b>-ēbā-</b>."
          },
          clues: [
            { say: "The present’s “I” ends in <b>-ō</b>: <i>agō</i>.", eliminates: "pres" },
            { say: "Is there <b>-ēbā-</b> in <i>agam</i>?" }
          ],
          why: "Ask what the present’s “I” is: <i>agō</i>. In the third family “I will” ends in <b>-am</b>: <b>agam</b>, the future, “I will drive”. It only looks like <i>eram</i>." },
        { id: "c8-future-4", type: "choice", shuffle: true,
          prompt: "All four have an e before the ending. Which one is a <b>future</b>?",
          options: forms(["dūcet", "docet", "monet", "videt"]), answer: "dūcet",
          whyNot: {
            "docet": "<i>Docēre</i> has a long <b>ē</b>: the second family. Its e is the stem’s, so <i>docet</i> is the present. Its future is <i>docēbit</i>.",
            "monet": "<i>Monēre</i> has a long <b>ē</b>: the second family. Its e is the stem’s, so <i>monet</i> is the present, “he / she / it warns”.",
            "videt": "<i>Vidēre</i> has a long <b>ē</b>: the second family. Its e is the stem’s, so <i>videt</i> is the present, “he / she / it sees”."
          },
          clues: [
            { say: "<i>Docēre</i> has a long <b>ē</b>: its e belongs to the stem.", eliminates: "docet" },
            { say: "<i>Monēre</i> is the same: second family.", eliminates: "monet" }
          ],
          why: "Read each infinitive. <i>Dūcere</i>, short e, is the third family: an <b>e</b> before <b>-t</b> is its future, <b>dūcet</b>, “he / she / it will lead”. In the second family the e is the stem’s." },
        { id: "c8-future-5", type: "choice", shuffle: true,
          prompt: "Put <i>docet</i> into the <b>future</b>. Keep the person.",
          options: forms(["docēbit", "dūcet", "docēbat", "docēbunt"]), answer: "docēbit",
          whyNot: {
            "dūcet": "<i>Dūcet</i> is the future of <i>dūcō</i>, a third-family verb. <i>Doceō</i> is second family: its future has <b>-bi-</b>.",
            "docēbat": "<i>Docēbat</i> has <b>-ēbā-</b>: the imperfect, “he / she / it was teaching”. The second family’s future has <b>-bi-</b>.",
            "docēbunt": "<i>Docēbunt</i> is the future, but <b>-nt</b> means “they”. Keep the <b>-t</b> of <i>docet</i>."
          },
          clues: [
            { say: "<i>Doceō</i> is second family: its future has <b>-bi-</b>, like <i>monēbit</i>.", eliminates: "dūcet" },
            { say: "<b>-bi-</b> is the future; <b>-ēbā-</b> is the imperfect.", eliminates: "docēbat" }
          ],
          why: "<i>Doceō, docēre</i> is the second family, like <i>moneō</i>: its future has <b>-bi-</b>, <b>docēbit</b>, “he / she / it will teach”. The third family’s future puts <b>e</b> before <b>-t</b>: <i>dūcet</i>." },
        { id: "c8-future-6", type: "choice", shuffle: true,
          prompt: "<i>vincō</i>, 3rd plural: present <i>vincunt</i>, imperfect <i>vincēbant</i>, future ___?",
          options: forms(["vincent", "vincunt", "vincet", "vincam"]), answer: "vincent",
          whyNot: {
            "vincunt": "<i>Vincunt</i> is the present again: a <b>u</b> before <b>-nt</b>. The row asks for the future.",
            "vincet": "<i>Vincet</i> is the future, but <b>-t</b> is one person. The row is “they”.",
            "vincam": "<i>Vincam</i> is the future of “I”, with <b>-am</b>. The row is “they”: <b>-nt</b>."
          },
          clues: [
            { say: "The third family’s future has an <b>e</b> before <b>-nt</b>, not a u.", eliminates: "vincunt" },
            { say: "3rd plural: “they”, <b>-nt</b>.", eliminates: "vincet" }
          ],
          why: "Keep <b>-nt</b> for “they” and change the vowel: in the third family the present has a u, the future an <b>e</b>: <b>vincent</b>, “they will conquer”. No <b>-bi-</b>." },
        { id: "c8-future-7", type: "sentence", shuffle: true, prompt: FORM_PROMPT,
          words: [TUM(true), n("discipulī", "nom", "discipulus"), n("philosophiam", "acc", "philosophia"), P(VT("discēbant", "discō", "learn", "imperfect"), ".")],
          translation: "Then the pupils <b>were learning</b> philosophy.",
          options: cells([["impf.3p", "they were learning"], ["fut.3p", "they will learn"], ["pres.3p", "they learn"], ["impf.3s", "he / she / it was learning"]]), answer: "impf.3p",
          whyNot: {
            "fut.3p": "The future would be <i>discent</i>, with no sign. <i>Discēbant</i> has <b>-ēbā-</b>: the imperfect.",
            "pres.3p": "The present would be <i>discunt</i>, with no sign. <i>Discēbant</i> has <b>-ēbā-</b>.",
            "impf.3s": "One person would be <i>discēbat</i>, with <b>-t</b>. <i>Discēbant</i> ends in <b>-nt</b>: the pupils."
          },
          clues: [
            { say: "<b>-ēbā-</b> between the stem and the ending: the imperfect.", eliminates: "fut.3p" },
            { say: "<b>-ēbā-</b> and then <b>-nt</b>: more than one pupil.", eliminates: "impf.3s" }
          ],
          why: "Find the sign between the stem and the ending: <b>-ēbā-</b> is the imperfect. <i>disc-</i> + <b>-ēbā-</b> + <b>-nt</b>: <b>discēbant</b>, “they were learning”." },
        { id: "c8-future-8", type: "choice", shuffle: true, gap: true,
          prompt: "“Tomorrow we <u>will thank</u> my sister.”" + GAP_PROMPT,
          words: [CRAS(true), n("sorōrī", "dat", "soror"), A(n("meae", "dat", "meus"), "sorōrī"), GRATIAS(), T(P(v("agēmus", "grātiās agere", "we will thank"), "."))],
          translation: "Tomorrow we <b>will thank</b> my sister.",
          options: forms(["agēmus", "agimus", "agēbāmus", "agam"]), answer: "agēmus",
          whyNot: {
            "agimus": "<i>Agimus</i> has an <b>i</b>: the present, “we thank”. <i>Crās</i> needs the future.",
            "agēbāmus": "<i>Agēbāmus</i> has <b>-ēbā-</b>: the imperfect, “we were thanking”. <i>Crās</i>, “tomorrow”, needs the future.",
            "agam": "<i>Agam</i> is a future, but it means “I will”. Here “we” thank: <b>-mus</b>."
          },
          clues: [
            { say: "<i>Crās</i>, “tomorrow”: the future, with an <b>ē</b>.", eliminates: "agimus" },
            { say: "“We”: <b>-mus</b>.", eliminates: "agam" }
          ],
          why: "<i>Grātiās agere</i> is “to thank”. Tomorrow, so the future: <i>ag-</i> + <b>-ēmus</b>, <b>agēmus</b>, “we will thank”. The one thanked is dative: <i>sorōrī meae</i>." },
        { id: "c8-future-9", type: "sentence", shuffle: true, prompt: FORM_PROMPT,
          words: [DUM(true), n("soror", "nom", "soror"), P(VT("docet", "doceō", "teach", "present"), ","), n("frāter", "nom", "frāter"), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "While the sister <b>teaches</b>, the brother writes.",
          options: cells([["pres.3s", "he / she / it teaches"], ["fut.3s", "he / she / it will teach"], ["impf.3s", "he / she / it was teaching"], ["pres.3p", "they teach"]]), answer: "pres.3s",
          whyNot: {
            "fut.3s": "The future of <i>doceō</i> would be <i>docēbit</i>, with <b>-bi-</b>. Its e is the stem’s: <i>docēre</i>.",
            "impf.3s": "The imperfect would be <i>docēbat</i>, with <b>-ēbā-</b>. <i>Docet</i> has no sign.",
            "pres.3p": "More than one would be <i>docent</i>, with <b>-nt</b>. One sister teaches: <b>-t</b>."
          },
          clues: [
            { say: "<i>Docēre</i> is the second family: the e of <i>docet</i> is the stem’s, not the future’s.", eliminates: "fut.3s" },
            { say: "One sister: <b>-t</b>.", eliminates: "pres.3p" }
          ],
          why: "Read the infinitive: <i>docēre</i>, long ē, the second family. There the e is the stem’s, so <b>docet</b> is the present, “he / she / it teaches”." },
        { id: "c8-future-10", type: "choice", shuffle: true,
          prompt: "Which form means “I will conquer”?",
          options: forms(["vincam", "vincō", "vincēbam", "vincēmus"]), answer: "vincam",
          whyNot: {
            "vincō": "<i>Vincō</i> is the present, “I conquer”. In the third family “I will” ends in <b>-am</b>.",
            "vincēbam": "<i>Vincēbam</i> has <b>-ēbā-</b>: the imperfect, “I was conquering”. “Will” asks for the future.",
            "vincēmus": "<i>Vincēmus</i> is the future, but <b>-mus</b> means “we”."
          },
          clues: [
            { say: "In the third family’s future, “I” ends in <b>-am</b>, not <b>-ō</b>.", eliminates: "vincō" },
            { say: "<b>-ēbā-</b> is the imperfect, “I was …”, not “I will”.", eliminates: "vincēbam" }
          ],
          why: "In the third family “I will” ends in <b>-am</b>: <i>vinc-</i> + <b>-am</b>, <b>vincam</b>, “I will conquer”. It ends like <i>eram</i>, but it is the future." }
      ]
    },

    /* ============================ FILE 3 ============================ */
    {
      id: "c8-prep", n: 3, title: "Which Case After It?",
      blurb: "ad, ex, in, sine, dē, post, propter, sub: each little word picks its case.",
      briefing: [
        { mood: "wave",
          say: "Two new little words: <i>ad</i>, “to, up to, near to”, and <i>ex</i>, “out of, from”. Each one picks the case of its noun." },
        { mood: "point",
          say: "<i>Ad</i> takes the <b>accusative</b>: <i>ad portam</i>, “to the gate”. <i>Ex</i> takes the <b>ablative</b>: <i>ex portā</i>, “out of the gate”. They are opposites." },
        { mood: "think",
          say: "Before a consonant <i>ex</i> may be just <i>ē</i>: <i>ē portā</i>. Before a vowel it is always <i>ex</i>: <i>ex agrō</i>." },
        { mood: "point", show: "recap",
          say: "Here are all eight little words you know. Learn each with its case, the way your word list gives it." },
        { mood: "search",
          say: "The nouns after them can be third declension now: <i>ad rēgem</i>, <i>ex cīvitāte</i>. Let’s go!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "acc", text: "ad, post, propter; sub when something moves: ad portam, post victōriam" },
          { k: "abl", text: "ex or ē, in, dē, sine; sub when nothing moves: ex agrō, sine pecūniā" }
        ]
      },
      questions: [
        { id: "c8-prep-1", type: "choice", shuffle: true,
          prompt: "Which is “to the king”?",
          options: forms(["ad rēgem", "ad rēge", "ad rēgis", "ex rēge"]), answer: "ad rēgem",
          whyNot: {
            "ad rēge": "<i>Rēge</i> is the ablative. <i>Ad</i> takes the accusative.",
            "ad rēgis": "<i>Rēgis</i> is the genitive, “of the king”: the second word of the entry, not a case for <i>ad</i>.",
            "ex rēge": "<i>Ex</i> means “out of, from”. “To” is <i>ad</i>."
          },
          clues: [
            { say: "<i>Ad</i> takes the accusative: <b>-em</b> in the third declension.", eliminates: "ad rēge" },
            { say: "“Of the king” would be <i>rēgis</i>.", eliminates: "ad rēgis" }
          ],
          why: "“To” is <i>ad</i>, and <i>ad</i> takes the accusative. Put <b>-em</b> on the base <i>rēg-</i> from <i>rēgis</i>: <b>ad rēgem</b>, “to the king”." },
        { id: "c8-prep-2", type: "choice", shuffle: true,
          prompt: "Which is “out of the field”?",
          options: forms(["ex agrō", "ē agrō", "ex agrum", "ad agrum"]), answer: "ex agrō",
          whyNot: {
            "ē agrō": "<i>Agrō</i> starts with a vowel, and <i>ē</i> stands only before a consonant. Before a vowel it is always <i>ex</i>.",
            "ex agrum": "<i>Agrum</i> is the accusative. <i>Ex</i> takes the ablative.",
            "ad agrum": "<i>Ad agrum</i> means “to the field”: the opposite."
          },
          clues: [
            { say: "<i>Ē</i> stands only before a consonant.", eliminates: "ē agrō" },
            { say: "<i>Ex</i> takes the ablative.", eliminates: "ex agrum" }
          ],
          why: "<b>ex agrō</b>, “out of the field”: <i>ex</i> takes the ablative, and before a vowel it is always <i>ex</i>, never <i>ē</i>." },
        { id: "c8-prep-3", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), IN(), T(n("pāce", "abl", "pāx", { tag: "after in" })), n("vītam", "acc", "vīta"), P(v("agit", "agō", "spends"), ".")],
          translation: "The queen spends her life in <b>peace</b>.",
          options: cases(["abl", "acc", "nom", "gen"]), answer: "abl",
          whyNot: {
            acc: "Here <i>in</i> means “in, on”, and then it takes the ablative. The accusative would be <i>pācem</i>.",
            nom: "The subject is <i>Rēgīna</i>. The nominative would be <i>pāx</i>.",
            gen: "“Of peace” would be <i>pācis</i>, the second word of the entry. The English says “in peace”."
          },
          clues: [
            { say: "Here <i>in</i>, “in, on”, takes the ablative.", eliminates: "acc" },
            { say: "The subject is <i>Rēgīna</i>.", eliminates: "nom" }
          ],
          why: "Find the little word: <i>in</i>. Here it means “in, on”, so it takes the ablative: <i>pāc-</i> + <b>-e</b>, <b>pāce</b>, “in peace”. <i>Vītam agere</i>: “to spend a life”." },
        { id: "c8-prep-4", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puellae", "nom", "puella"), n("rosās", "acc", "rosa"), EX(), T(n("agrō", "abl", "ager", { tag: "after ex" })), P(v("gerunt", "gerō", "(they) carry"), ".")],
          translation: "The girls carry roses out of <b>the field</b>.",
          options: cases(["abl", "dat", "acc", "gen"]), answer: "abl",
          whyNot: {
            dat: "<b>-ō</b> can be the dative too, “to the field”. But <i>ex</i> takes the ablative.",
            acc: "<i>Ex</i> does not take the accusative. That would be <i>agrum</i>.",
            gen: "“Of the field” would be <i>agrī</i>. The English says “out of the field”: <i>ex</i>."
          },
          clues: [
            { say: "<i>Ex</i> takes the ablative, never the accusative.", eliminates: "acc" },
            { say: "On <i>agrō</i>, <b>-ō</b> is dative or ablative: the little word <i>ex</i> decides.", eliminates: "dat" }
          ],
          why: "Look at the little word before it: <i>ex</i>, “out of”. <i>Ex</i> always takes the ablative: <b>agrō</b>. Before the vowel a it must be <i>ex</i>, not <i>ē</i>." },
        { id: "c8-prep-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The writer was writing a book <u>about liberty</u>.”" + GAP_PROMPT,
          words: [n("Scrīptor", "nom", "scrīptor"), n("librum", "acc", "liber"), DE(), T(n("lībertāte", "abl", "lībertās", { tag: "after dē" })), P(v("scrībēbat", "scrībō", "was writing"), ".")],
          translation: "The writer was writing a book <b>about liberty</b>.",
          options: forms(["lībertāte", "lībertātem", "lībertātis", "lībertās"]), answer: "lībertāte",
          whyNot: {
            "lībertātem": "<i>Lībertātem</i> is the accusative. <i>Dē</i> takes the ablative.",
            "lībertātis": "<i>Lībertātis</i> means “of liberty”: the second word of the entry. “About liberty” needs <i>dē</i> and the ablative.",
            "lībertās": "<i>Lībertās</i> is the nominative. After <i>dē</i> comes the ablative."
          },
          clues: [
            { say: "<i>Dē</i> takes the ablative: <b>-e</b> in the third declension.", eliminates: "lībertātem" },
            { say: "“About liberty” is not “of liberty”.", eliminates: "lībertātis" }
          ],
          why: "Look at the little word: <i>dē</i>, “about”, takes the ablative. Take the base from <i>lībertātis</i> and add <b>-e</b>: <b>lībertāte</b>." },
        { id: "c8-prep-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet teaches the boys <u>under the gate</u>.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), SUB(), T(n("portā", "abl", "porta", { tag: "after sub" })), n("puerōs", "acc", "puer"), P(v("docet", "doceō", "teaches"), ".")],
          translation: "The poet teaches the boys <b>under the gate</b>.",
          options: forms(["portā", "portam", "portae", "porta"]), answer: "portā",
          whyNot: {
            "portam": "<i>Sub</i> takes the accusative only when someone moves under something. Here the poet teaches in one place.",
            "portae": "<i>Portae</i> means “of the gate”, “to the gate” or “gates”. After <i>sub</i> comes the ablative here.",
            "porta": "<i>Porta</i> is the nominative, with a short a. The ablative has a long <b>ā</b>."
          },
          clues: [
            { say: "Nothing moves: <i>sub</i> takes the ablative.", eliminates: "portam" },
            { say: "The ablative has a long <b>ā</b>.", eliminates: "porta" }
          ],
          why: "Nobody moves: the poet teaches in one place, so <i>sub</i> takes the ablative, <b>portā</b>, “under the gate”. Chapter 7’s rule: <i>sub</i> with the accusative is for moving." },
        { id: "c8-prep-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [POST(true), T(n("victōriam", "acc", "victōria", { tag: "after post" })), n("pāx", "nom", "pāx"), P(v("erat", "sum", "was"), ".")],
          translation: "After <b>the victory</b> there was peace.",
          options: cases(["acc", "nom", "abl", "gen"]), answer: "acc",
          whyNot: {
            nom: "The subject is <i>pāx</i>. <i>Victōriam</i> ends in <b>-am</b>: not the nominative.",
            abl: "<i>Post</i> takes the accusative. The ablative would be <i>victōriā</i>.",
            gen: "“Of the victory” would be <i>victōriae</i>. After <i>post</i> comes the accusative."
          },
          clues: [
            { say: "<i>Post</i> takes the accusative, as <i>ad</i> and <i>propter</i> do.", eliminates: "abl" },
            { say: "The subject is <i>pāx</i>: there was peace.", eliminates: "nom" }
          ],
          why: "Look at the little word before it: <i>post</i>, “after”, takes the accusative: <b>victōriam</b>. After the victory there was peace." },
        { id: "c8-prep-8", type: "choice", shuffle: true, gap: true,
          prompt: "“They praise the queen <u>because of her courage</u>.”" + GAP_PROMPT,
          words: [PROPTER(true), T(n("virtūtem", "acc", "virtūs", { tag: "after propter" })), n("rēgīnam", "acc", "rēgīna"), P(v("laudant", "laudō", "(they) praise"), ".")],
          translation: "They praise the queen <b>because of her courage</b>.",
          options: forms(["virtūtem", "virtūte", "virtūtis", "virtūs"]), answer: "virtūtem",
          whyNot: {
            "virtūte": "<i>Virtūte</i> is the ablative. <i>Propter</i> takes the accusative.",
            "virtūtis": "<i>Virtūtis</i> means “of courage”. “Because of” is <i>propter</i> with the accusative.",
            "virtūs": "<i>Virtūs</i> is the nominative, the subject’s form. After <i>propter</i> comes the accusative."
          },
          clues: [
            { say: "<i>Propter</i> takes the accusative.", eliminates: "virtūte" },
            { say: "“Because of” is not “of”: no genitive here.", eliminates: "virtūtis" }
          ],
          why: "Look at the little word: <i>propter</i>, “because of”, takes the accusative. Put <b>-em</b> on the base <i>virtūt-</i> from <i>virtūtis</i>: <b>virtūtem</b>." },
        { id: "c8-prep-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen leads the troops <u>to</u> the gate.” Which little word fills the gap?",
          words: [n("Rēgīna", "nom", "rēgīna"), n("cōpiās", "acc", "cōpiae"), T(AD()), n("portam", "acc", "porta", { tag: "after ad" }), P(v("dūcit", "dūcō", "leads"), ".")],
          translation: "The queen leads the troops <b>to</b> the gate.",
          options: forms(["ad", "ex", "dē", "sine"]), answer: "ad",
          whyNot: {
            "ex": "<i>Ex</i> means “out of”, and it takes the ablative: <i>ex portā</i>. <i>Portam</i> is accusative.",
            "dē": "<i>Dē</i> means “down from, about”, and it takes the ablative: <i>dē portā</i>. <i>Portam</i> is accusative.",
            "sine": "<i>Sine</i> means “without”, and it takes the ablative. <i>Portam</i> is accusative, and the English says “to”."
          },
          clues: [
            { say: "<i>Portam</i> is accusative. Which of these little words takes it?", eliminates: "ex" },
            { say: "<i>Dē</i> means “down from, about”, not “to”.", eliminates: "dē" }
          ],
          why: "<i>Portam</i> is accusative, and the English says “to”: <b>ad</b> <i>portam</i>. <i>Ad</i> takes the accusative; <i>ex</i>, <i>dē</i> and <i>sine</i> take the ablative." },
        { id: "c8-prep-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [EX(true), n("librīs", "abl", "liber", { tag: "after ex" }), T(n("Cicerōnis", "gen", "Cicerō")), n("multa", "acc", "multus", { tag: "many things" }), P(v("discimus", "discō", "we learn"), ".")],
          translation: "We learn many things from <b>Cicero’s</b> books.",
          options: cases(["gen", "abl", "acc", "dat"]), answer: "gen",
          whyNot: {
            abl: "<i>Ex</i> goes with <i>librīs</i>, the ablative right after it. <i>Cicerōnis</i> says whose books.",
            acc: "The accusative would be <i>Cicerōnem</i>. What we learn is <i>multa</i>, many things.",
            dat: "“To Cicero” would be <i>Cicerōnī</i>. Nobody gives anything."
          },
          clues: [
            { say: "“Cicero’s books”: whose books are they?", eliminates: "dat" },
            { say: "The noun after <i>ex</i> is <i>librīs</i>, and it is the ablative.", eliminates: "abl" }
          ],
          why: "Ask whose books: Cicero’s. Whose is the genitive, and the third declension’s genitive singular ends in <b>-is</b>: <b>Cicerōnis</b>. The ablative after <i>ex</i> is <i>librīs</i>." }
      ]
    },

    /* ============================ FILE 4 ============================ */
    {
      id: "c8-jobs", n: 4, title: "Jobs for the Third Family",
      blurb: "Who does it, who gets it, who receives it: the jobs, with the new verbs.",
      briefing: [
        { mood: "wave",
          say: "The new verbs do jobs with nouns, just like the old ones: someone writes, something is written, someone receives it." },
        { mood: "point",
          say: "Many of the new nouns are third declension, from chapter 7: <i>frāter</i> does it, <i>frātrem</i> gets the action, <i>frātrī</i> receives, <i>frātris</i> says whose." },
        { mood: "think", show: "recap",
          say: "Two look-alikes. <b>-is</b> can be a noun’s “of” (<i>frātris</i>) or a verb’s “you (sg.)” (<i>agis</i>). <b>-ēs</b> can be more than one (<i>sorōrēs</i>) or “you (sg.) will” (<i>dūcēs</i>). Ask: noun or verb?" },
        { mood: "point",
          say: "And one new phrase: <i>grātiās agere</i>, “to thank”. The person you thank receives the thanks, so it is <b>dative</b>: <i>Amīcīs grātiās agimus</i>, “We thank our friends.”" },
        { mood: "search", say: "Let’s question the suspects!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "frāter scrībit: the brother writes" },
          { k: "acc", text: "frātrem dūcit: leads the brother" },
          { k: "dat", text: "frātrī grātiās agit: thanks the brother" },
          { k: "gen", text: "liber frātris: the brother’s book" },
          { k: "verb", text: "agis, dūcēs: -is and -ēs in a verb" }
        ]
      },
      questions: [
        { id: "c8-jobs-1", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Sorōrēs", "nom", "soror")), A(n("meae", "nom", "meus"), "sorōrēs"), n("carmina", "acc", "carmen"), P(v("scrībunt", "scrībō", "(they) write"), ".")],
          translation: "My <b>sisters</b> write songs.",
          options: jobs(["nom", "acc", "voc", "gen"]), answer: "nom",
          whyNot: {
            acc: "<b>-ēs</b> can be the accusative plural too. But the describing word is <i>meae</i>, not <i>meās</i>: a subject.",
            voc: "Nobody is spoken to: there is no <i>Ō</i> and no comma.",
            gen: "“Of the sisters” would be <i>sorōrum</i>. Here the sisters do the writing."
          },
          clues: [
            { say: "<i>Meae</i>, not <i>meās</i>: the nominative.", eliminates: "acc" },
            { say: "<i>Scrībunt</i> needs a subject: “they”. Who writes?", eliminates: "gen" }
          ],
          why: "Ask who writes: my sisters. The one who does it is the subject, nominative: <b>Sorōrēs</b>, plural like <i>meae</i> and <i>scrībunt</i>." },
        { id: "c8-jobs-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), T(n("sorōrēs", "acc", "soror")), A(n("meās", "acc", "meus"), "sorōrēs"), P(v("dūcit", "dūcō", "leads"), ".")],
          translation: "The queen leads my <b>sisters</b>.",
          options: jobs(["acc", "nom", "dat", "gen"]), answer: "acc",
          whyNot: {
            nom: "<b>-ēs</b> can be the subject too, but <i>meās</i> is accusative, and the queen does the leading.",
            dat: "“To my sisters” would be <i>sorōribus</i>. Nothing is given here.",
            gen: "“Of my sisters” would be <i>sorōrum</i>. The sisters are the ones led."
          },
          clues: [
            { say: "<i>Meās</i> ends in <b>-ās</b>: accusative.", eliminates: "nom" },
            { say: "<i>Rēgīna</i> does the leading, and nothing is given.", eliminates: "dat" }
          ],
          why: "The queen leads whom? My sisters: <b>sorōrēs</b> is the direct object, accusative plural, like <i>meās</i>. <i>Dūcit</i> has its subject, <i>Rēgīna</i>." },
        { id: "c8-jobs-3", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Liber", "nom", "liber"), T(n("frātris", "gen", "frāter")), A(n("meī", "gen", "meus"), "frātris"), PR(n("novus", "pred", "novus"), "liber", "is"), P(v("est", "sum", "is"), ".")],
          translation: "My <b>brother’s</b> book is new.",
          options: jobs(["gen", "nom", "dat"]).concat([{ k: "verb", label: "Verb", sub: "an action, like agis" }]), answer: "gen",
          whyNot: {
            verb: "<i>Frātris</i> ends in <b>-is</b>, like the verb <i>agis</i>, “you (sg.) drive”. But it comes from <i>frāter, frātris</i>, a noun.",
            nom: "The subject is <i>Liber</i>, the book. “The brother” as the subject would be <i>frāter</i>.",
            dat: "“To the brother” would be <i>frātrī</i>. Nothing is given here."
          },
          clues: [
            { say: "<i>Frātris</i> is the second word of the entry <i>frāter, frātris</i>.", eliminates: "verb" },
            { say: "The book is the subject: <i>Liber</i>.", eliminates: "nom" }
          ],
          why: "Whose book? My brother’s: <b>frātris</b> is the genitive, “of the brother”, from <i>frāter, frātris</i>, m. Its <b>-is</b> is a noun’s ending, not a verb’s." },
        { id: "c8-jobs-4", type: "choice", shuffle: true,
          prompt: "Which word is a <b>verb</b>: “you (sg.) …”?",
          options: forms(["agis", "laudis", "frātris", "scrīptōris"]), answer: "agis",
          whyNot: {
            "laudis": "<i>Laudis</i> is “of praise”, from <i>laus, laudis</i>. The verb is <i>laudās</i>, “you (sg.) praise”.",
            "frātris": "<i>Frātris</i> is “of the brother”, the second word of the entry <i>frāter, frātris</i>. It is no verb.",
            "scrīptōris": "<i>Scrīptōris</i> is “of the writer”, the second word of the entry <i>scrīptor, scrīptōris</i>. It is no verb."
          },
          clues: [
            { say: "A genitive of the third declension ends in <b>-is</b> too: think of <i>laus, laudis</i>.", eliminates: "laudis" },
            { say: "Think of the entry <i>frāter, frātris</i>.", eliminates: "frātris" }
          ],
          why: "<b>agis</b> is a verb: <i>ag-</i> + <b>-is</b>, “you (sg.) drive”. <i>Laudis</i>, <i>frātris</i> and <i>scrīptōris</i> are genitives, “of …”: each is the second word of a noun’s entry." },
        { id: "c8-jobs-5", type: "choice", shuffle: true,
          prompt: "Which <b>-ēs</b> word is a <b>verb</b>: “you (sg.) will …”?",
          options: forms(["dūcēs", "frātrēs", "sorōrēs", "rēgēs"]), answer: "dūcēs",
          whyNot: {
            "frātrēs": "<i>Frātrēs</i> is a noun: “brothers”, the plural of <i>frāter</i>. A noun cannot say “you (sg.) will”.",
            "sorōrēs": "<i>Sorōrēs</i> is a noun: “sisters”, the plural of <i>soror</i>. A noun cannot say “you (sg.) will”.",
            "rēgēs": "<i>Rēgēs</i> is a noun: “kings”, the plural of <i>rēx</i>. A noun cannot say “you (sg.) will”."
          },
          clues: [
            { say: "<i>Frāter</i> is a noun, and <b>-ēs</b> makes it plural.", eliminates: "frātrēs" },
            { say: "<i>Rēx</i> is a noun too: <b>-ēs</b>, more than one king.", eliminates: "rēgēs" }
          ],
          why: "Ask: noun or verb? <i>Dūcō</i> is a verb: <i>dūc-</i> + <b>-ēs</b>, <b>dūcēs</b>, “you (sg.) will lead”, the third family’s future. The other three are nouns, plural." },
        { id: "c8-jobs-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Puerī", "nom", "puer"), T(n("frātrī", "dat", "frāter")), A(n("meō", "dat", "meus"), "frātrī"), GRATIAS(), P(v("agunt", "grātiās agere", "(they) thank"), ".")],
          translation: "The boys thank <b>my brother</b>.",
          options: jobs(["dat", "acc", "gen", "abl"]), answer: "dat",
          whyNot: {
            acc: "In English “thank” has a direct object. In Latin <i>grātiās</i>, thanks, are given; my brother receives them.",
            gen: "<b>-ī</b> is the genitive of <i>amīcus</i>, not of <i>frāter</i>. “Of my brother” would be <i>frātris</i>.",
            abl: "There is no little word, and the ablative would be <i>frātre</i>."
          },
          clues: [
            { say: "<i>Grātiās agere</i>: the thanks are given, and the one thanked receives them.", eliminates: "acc" },
            { say: "The genitive of <i>frāter</i> is <i>frātris</i>.", eliminates: "gen" }
          ],
          why: "<i>Grātiās agere</i>, “to thank”, is “to give thanks”: the thanks go <b>to</b> someone. So my brother is dative, <b>frātrī</b>, the one who receives." },
        { id: "c8-jobs-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Magistra", "nom", "magister"), A(n("bona", "nom", "bonus"), "magistra"), T(n("puerōs", "acc", "puer")), P(v("docet", "doceō", "teaches"), ".")],
          translation: "The good teacher teaches <b>the boys</b>.",
          options: jobs(["acc", "dat", "nom", "gen"]), answer: "acc",
          whyNot: {
            dat: "<i>Doceō</i> takes the ones taught in the accusative, not the dative. The dative would be <i>puerīs</i>.",
            nom: "The subject is <i>Magistra</i>, the teacher. The boys are taught.",
            gen: "“Of the boys” would be <i>puerōrum</i>. The boys are the ones taught."
          },
          clues: [
            { say: "<b>-ōs</b>: accusative plural.", eliminates: "dat" },
            { say: "The teacher does the teaching: <i>Magistra</i> is the subject.", eliminates: "nom" }
          ],
          why: "Whom does the teacher teach? The boys: <b>puerōs</b>, the direct object. <i>Doceō</i> takes the accusative of the ones taught." },
        { id: "c8-jobs-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Cicerō", "nom", "Cicerō"), T(PR(n("scrīptor", "pred", "scrīptor"), "Cicerō", "was")), A(n("magnus", "pred", "magnus"), "scrīptor"), P(v("erat", "sum", "was"), ".")],
          translation: "Cicero was a great <b>writer</b>.",
          options: jobs(["pred", "nom", "acc", "gen"]), answer: "pred",
          whyNot: {
            nom: "The subject is <i>Cicerō</i>. <i>Scrīptor</i> says what he was.",
            acc: "<i>Erat</i> is a form of <i>sum</i>: it takes no direct object. The accusative would be <i>scrīptōrem</i>.",
            gen: "“Of the writer” would be <i>scrīptōris</i>. <i>Scrīptor</i> says what Cicero was."
          },
          clues: [
            { say: "<i>Erat</i> is a form of <i>sum</i>: no direct object.", eliminates: "acc" },
            { say: "One subject is enough: <i>Cicerō</i>.", eliminates: "nom" }
          ],
          why: "<i>Erat</i>, “was”, works like an equals sign: Cicero = a great writer. <b>scrīptor</b> is the predicate nominative, nominative like <i>Cicerō</i>." },
        { id: "c8-jobs-9", type: "choice", shuffle: true,
          prompt: "Which is the full entry of <i>laus</i>, “praise”?",
          options: forms(["laus, laudis, f.", "laus, laudem, f.", "laus, laudis, m.", "laus, laudī, f."]), answer: "laus, laudis, f.",
          whyNot: {
            "laus, laudem, f.": "<i>Laudem</i> is the accusative, praise as the object. An entry gives the genitive: <i>laudis</i>.",
            "laus, laudis, m.": "<i>Laus</i> is feminine: <i>magna laus</i>, “great praise”. The entry must end in f.",
            "laus, laudī, f.": "<i>Laudī</i> is the dative, “to or for praise”. An entry’s second word is the genitive: in the third declension, <b>-is</b>."
          },
          clues: [
            { say: "The second word of an entry is the genitive. In the third declension it ends in <b>-is</b>.", eliminates: "laus, laudī, f." },
            { say: "Its describing words are feminine: <i>magna laus</i>.", eliminates: "laus, laudis, m." }
          ],
          why: "In the third declension an entry gives the nominative, the genitive in <b>-is</b>, and the gender: <b>laus, laudis, f.</b> The base comes from the genitive: <i>laud-</i>." },
        { id: "c8-jobs-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Īra", "nom", "īra"), T(n("ratiōnem", "acc", "ratiō")), NUMQUAM(), P(v("vincit", "vincō", "overcomes"), ".")],
          translation: "Anger never overcomes <b>reason</b>.",
          options: jobs(["acc", "nom", "abl", "gen"]), answer: "acc",
          whyNot: {
            nom: "The subject is <i>Īra</i>, anger. Reason is what it never overcomes.",
            abl: "There is no little word, and the ablative would be <i>ratiōne</i>.",
            gen: "“Of reason” would be <i>ratiōnis</i>. Reason is what anger never overcomes."
          },
          clues: [
            { say: "<b>-em</b>: accusative singular.", eliminates: "abl" },
            { say: "<i>Īra</i> does the overcoming.", eliminates: "nom" }
          ],
          why: "Ask what anger never overcomes: reason. What gets the action is accusative, here <i>ratiōn-</i> + <b>-em</b>: <b>ratiōnem</b>, the direct object." }
      ]
    },

    /* ============================ FILE 5 ============================ */
    {
      id: "c8-final", n: 5, title: "Year-End Case Files",
      blurb: "All of 6th grade in one case: the jobs, three tenses, three families.",
      briefing: [
        { mood: "wave",
          say: "Detective, this is the big one: every chapter of the year in one case." },
        { mood: "point",
          say: "Jobs: who does it, whose, who receives, what gets the action, by or with what, and who is spoken to." },
        { mood: "think",
          say: "Verbs: three tenses and three families. <b>-bā-</b> and <b>-ēbā-</b> are the past; <b>-bi-</b>, and the third family’s <b>-am</b>, <b>-ēs</b>, <b>-et</b>, the future." },
        { mood: "point", point: "notebook",
          say: "Every chart of the year is in your <b>Notebook</b>." },
        { mood: "search", show: "recap",
          say: "Fifteen questions. Take your time, and ask the Inspector when you need a hint." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "Subject: who does it? It matches the verb." },
          { k: "gen", text: "Possession: whose is it?" },
          { k: "dat", text: "Indirect object: who receives it?" },
          { k: "acc", text: "Direct object: what gets the action?" },
          { k: "abl", text: "By, with or from what? Also after in, ex, dē, sine." },
          { k: "voc", text: "Direct address: who is being talked to?" },
          { k: "verb", text: "Past: -bā-, -ēbā-. Future: -bi-, or -am, -ēs, -et." }
        ]
      },
      questions: [
        { id: "c8-fin-1", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Save (pl.)</u> the country, friends!”" + GAP_PROMPT,
          words: [T(v("Servāte", "servō", "save!")), P(n("patriam", "acc", "patria"), ","), P(n("amīcī", "voc", "amīcus"), "!")],
          translation: "<b>Save</b> the country, friends!",
          options: forms(["servāte", "servātis", "servā", "servāre"]), answer: "servāte",
          whyNot: {
            "servātis": "<i>Servātis</i> is a statement, “you (pl.) save”. An order to more than one ends in <b>-te</b>.",
            "servā": "<i>Servā</i> is an order to one person. The friends are many.",
            "servāre": "<i>Servāre</i> is the infinitive, “to save”. The friends are told what to do: an order."
          },
          clues: [
            { say: "<b>-te</b>: an order to more than one. <b>-tis</b> is a statement.", eliminates: "servātis" },
            { say: "<i>Amīcī</i>: many friends.", eliminates: "servā" }
          ],
          why: "Count who is told: <i>amīcī</i>, many friends. An order to more than one ends in <b>-te</b>: <i>servā-</i> + <b>-te</b>, <b>servāte</b>." },
        { id: "c8-fin-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Rosae", "nom", "rosa"), T(n("rēgīnae", "gen", "rēgīna")), PR(n("pulchrae", "pred", "pulcher"), "rosae", "are"), P(v("sunt", "sum", "are"), ".")],
          translation: "<b>The queen’s</b> roses are beautiful.",
          options: jobs(["gen", "dat", "nom", "abl"]), answer: "gen",
          whyNot: {
            dat: "<b>-ae</b> can be the dative, “to the queen”, but nothing is given here.",
            nom: "<b>-ae</b> can be the nominative plural too, but the subject is <i>Rosae</i>, the roses.",
            abl: "The ablative of <i>rēgīna</i> would be <i>rēgīnā</i>, with a long ā, and no little word stands before it."
          },
          clues: [
            { say: "<i>Rosae</i> is the subject: whose roses?", eliminates: "nom" },
            { say: "Nothing is given to anyone.", eliminates: "dat" }
          ],
          why: "Ask whose roses: the queen’s. Whose is the genitive: <b>rēgīnae</b>. <i>Rosae</i>, the subject, and <i>pulchrae</i> end in <b>-ae</b> too, as nominative plurals." },
        { id: "c8-fin-3", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Fīlius", "nom", "fīlius"), n("agricolae", "gen", "agricola"), T(n("puerō", "dat", "puer")), n("librum", "acc", "liber"), P(v("dat", "dō", "gives"), ".")],
          translation: "The farmer’s son gives <b>the boy</b> a book.",
          options: jobs(["dat", "abl", "gen", "acc"]), answer: "dat",
          whyNot: {
            abl: "<b>-ō</b> can be the ablative too, but there is no little word, and a giving verb wants a receiver.",
            gen: "The genitive here is <i>agricolae</i>, “the farmer’s”. “Of the boy” would be <i>puerī</i>.",
            acc: "The book gets the action: <i>librum</i>. The boy as the object would be <i>puerum</i>."
          },
          clues: [
            { say: "<i>Dat</i>: a giving verb wants a receiver.", eliminates: "abl" },
            { say: "<i>Librum</i> gets the action: the book is given.", eliminates: "acc" }
          ],
          why: "Ask who receives the book: the boy. The one who receives is dative, the indirect object: <b>puerō</b>. <i>Agricolae</i> says whose son." },
        { id: "c8-fin-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen’s <u>gifts</u> are many.”" + GAP_PROMPT,
          words: [T(n("Dōna", "nom", "dōnum")), n("rēgīnae", "gen", "rēgīna"), PR(n("multa", "pred", "multus"), "dōna", "are"), P(v("sunt", "sum", "are"), ".")],
          translation: "The queen’s <b>gifts</b> are many.",
          options: forms(["dōna", "dōnum", "dōnōrum", "dōnīs"]), answer: "dōna",
          whyNot: {
            "dōnum": "<i>Dōnum</i> is one gift. <i>Sunt</i> needs more than one.",
            "dōnōrum": "<i>Dōnōrum</i> means “of the gifts”. Here the gifts are the subject: nominative.",
            "dōnīs": "<i>Dōnīs</i> means “to the gifts” or “by the gifts”. The gifts are the subject: nominative."
          },
          clues: [
            { say: "<i>Sunt</i>: more than one.", eliminates: "dōnum" },
            { say: "The gifts are the subject: nominative, not “of”.", eliminates: "dōnōrum" }
          ],
          why: "Ask what is many: the gifts, the subject. In the plural a neuter nominative ends in <b>-a</b>: <b>dōna</b>, and <i>multa</i> agrees with it." },
        { id: "c8-fin-5", type: "choice", shuffle: true,
          prompt: "Which phrase means “our free country” as the <b>subject</b>?",
          options: forms(["patria nostra lībera", "patria noster līber", "patriam nostram līberam", "patriae nostrae līberae"]), answer: "patria nostra lībera",
          whyNot: {
            "patria noster līber": "<i>Patria</i> is feminine, so its describing words are feminine too.",
            "patriam nostram līberam": "That is the accusative: the country as the direct object. The subject is nominative.",
            "patriae nostrae līberae": "That is “of” or “to our free country”. As a subject, it would be more than one country."
          },
          clues: [
            { say: "<i>Patria</i> is feminine: its describing words are too.", eliminates: "patria noster līber" },
            { say: "Nothing asks for “of”.", eliminates: "patriae nostrae līberae" }
          ],
          why: "<b>patria nostra lībera</b>: all three words are feminine, singular and nominative. <i>Līber</i> keeps its e, <i>lībera</i>; <i>noster</i> drops it, <i>nostra</i>." },
        { id: "c8-fin-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The pupils <u>can</u> learn many things.”" + GAP_PROMPT,
          words: [n("Discipulī", "nom", "discipulus"), n("multa", "acc", "multus", { tag: "many things" }), INF("discere", "discō", "to learn"), T(P(v("possunt", "possum", "can"), "."))],
          translation: "The pupils <b>can</b> learn many things.",
          options: forms(["possunt", "poterant", "possumus", "potest"]), answer: "possunt",
          whyNot: {
            "poterant": "<i>Poterant</i> is the imperfect, “they could” or “they were able”. “Can” is the present.",
            "possumus": "<i>Possumus</i> is “we can”. The pupils are “they”.",
            "potest": "<i>Potest</i> is “he / she / it can”: one person. The pupils are more than one: <b>-nt</b>."
          },
          clues: [
            { say: "“Can” is the present: the present of <i>sum</i> is inside it.", eliminates: "poterant" },
            { say: "The pupils: more than one, “they”, <b>-nt</b>.", eliminates: "potest" }
          ],
          why: "Ask who can: the pupils, “they”. Like <i>sunt</i>, “they” ends in <b>-nt</b>: <b>pos-</b> + <i>sunt</i>, <b>possunt</b>, “they can”." },
        { id: "c8-fin-7", type: "choice", shuffle: false,
          prompt: "The entry is <i>frāter, frātris</i>, m. What is the base?",
          options: forms(["frāter-", "frātri-", "frātr-", "frātris-"]), answer: "frātr-",
          whyNot: {
            "frāter-": "<i>Frāter</i> is the nominative, and it hides the base. Look at the genitive, <i>frātris</i>: the e is gone.",
            "frātri-": "Only the <b>-s</b> is gone. Take off all of <b>-is</b>.",
            "frātris-": "<i>Frātris</i> is the whole genitive. Take <b>-is</b> off it first."
          },
          clues: [
            { say: "The base comes from the genitive, not from the nominative.", eliminates: "frāter-" },
            { say: "Take off all of <b>-is</b>, not just the <b>-s</b>.", eliminates: "frātri-" }
          ],
          why: "The base comes from the genitive: take <b>-is</b> off <i>frātris</i>, <b>frātr-</b>. The e of <i>frāter</i> drops out: <i>frātrem</i>, <i>frātrī</i>." },
        { id: "c8-fin-8", type: "choice", shuffle: true, gap: true,
          prompt: "“They praise the <u>good</u> sister.”" + GAP_PROMPT,
          words: [n("Sorōrem", "acc", "soror"), T(A(n("bonam", "acc", "bonus"), "sorōrem")), P(v("laudant", "laudō", "(they) praise"), ".")],
          translation: "They praise the <b>good</b> sister.",
          options: forms(["bonam", "bonum", "bona", "bonae"]), answer: "bonam",
          whyNot: {
            "bonum": "<i>Soror</i> ends in <b>-or</b> like <i>amor</i>, but it is feminine, so its describing word is too.",
            "bona": "<i>Bona</i> is the nominative. The sister gets the praise: accusative.",
            "bonae": "<i>Bonae</i> is “of the good sister”, “to the good sister” or more than one. The sister gets the praise: accusative."
          },
          clues: [
            { say: "<i>Soror</i> is feminine, though it ends in <b>-or</b>.", eliminates: "bonum" },
            { say: "The sister gets the praise: accusative.", eliminates: "bona" }
          ],
          why: "Find the noun it describes: <i>Sorōrem</i>, accusative, and <i>soror</i> is feminine. A describing word copies gender, number and case: <b>bonam</b>. The endings need not look alike." },
        { id: "c8-fin-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen has a large <u>supply</u> of money.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), A(n("magnam", "acc", "magnus"), "cōpiam"), T(n("cōpiam", "acc", "cōpia")), n("pecūniae", "gen", "pecūnia"), P(v("habet", "habeō", "has"), ".")],
          translation: "The queen has a large <b>supply</b> of money.",
          options: forms(["cōpiam", "cōpiās", "cōpia", "cōpiae"]), answer: "cōpiam",
          whyNot: {
            "cōpiās": "<i>Cōpiās</i> is the plural, “troops” or “supplies”. <i>Magnam</i> is singular.",
            "cōpia": "<i>Cōpia</i> is the nominative. The queen has it: accusative.",
            "cōpiae": "<i>Cōpiae</i> is “of the supply”, “to the supply” or the plural, “troops”. The queen has it: accusative."
          },
          clues: [
            { say: "<i>Magnam</i> is singular, so its noun is too.", eliminates: "cōpiās" },
            { say: "The queen has it: the direct object, accusative.", eliminates: "cōpia" }
          ],
          why: "What the queen has gets the action: accusative singular, like <i>magnam</i>: <b>cōpiam</b>, “supply”. In the plural, <i>cōpiae</i> means “troops”." },
        { id: "c8-fin-10", type: "choice", shuffle: true,
          prompt: "Which entry is written right?",
          options: forms(["ratiō, ratiōnis, f.", "lībertās, lībertātis, m.", "scrīptor, scrīptōris, f.", "soror, sorōris, m."]), answer: "ratiō, ratiōnis, f.",
          whyNot: {
            "lībertās, lībertātis, m.": "<i>Lībertās</i> is feminine, like <i>cīvitās</i> and <i>virtūs</i>: <i>lībertās, lībertātis</i>, f.",
            "scrīptor, scrīptōris, f.": "The word <i>scrīptor</i> is masculine: <i>scrīptor, scrīptōris</i>, m. Its <b>-or</b> does not tell the gender.",
            "soror, sorōris, m.": "A sister is feminine: <i>soror, sorōris</i>, f. It ends like <i>amor</i>, but its gender is its own."
          },
          clues: [
            { say: "A sister is a woman. Which gender is that?", eliminates: "soror, sorōris, m." },
            { say: "<i>Lībertās</i> goes like <i>cīvitās</i>. Which gender is <i>cīvitās</i>?", eliminates: "lībertās, lībertātis, m." }
          ],
          why: "<b>ratiō, ratiōnis, f.</b>: the genitive with <b>-is</b>, then the gender. Learn the gender with the entry: <i>lībertās</i> and <i>soror</i> are feminine, <i>scrīptor</i> is masculine." },
        { id: "c8-fin-11", type: "choice", shuffle: true,
          prompt: "Which are the principal parts of <i>scrībō</i>, “write”?",
          options: forms(["scrībō, scrībere, scrīpsī, scrīptum", "scrībō, scrībere, scrībēbam, scrīptum", "scrībō, scrībis, scrībit", "scrībere, scrībō, scrīpsī, scrīptum"]), answer: "scrībō, scrībere, scrīpsī, scrīptum",
          whyNot: {
            "scrībō, scrībere, scrībēbam, scrīptum": "<i>Scrībēbam</i>, “I was writing”, is the imperfect, not a principal part.",
            "scrībō, scrībis, scrībit": "Those are three forms of the present. <i>Scrībō</i> has four principal parts.",
            "scrībere, scrībō, scrīpsī, scrīptum": "First comes the “I” form, <i>scrībō</i>, then the infinitive, <i>scrībere</i>."
          },
          clues: [
            { say: "The principal parts start with the “I” form, then the infinitive.", eliminates: "scrībere, scrībō, scrīpsī, scrīptum" },
            { say: "<i>Scrībō</i> has four principal parts, not three.", eliminates: "scrībō, scrībis, scrībit" }
          ],
          why: "In order: “I” form, infinitive, then two to learn by heart: <i>scrīpsī, scrīptum</i>." },
        { id: "c8-fin-12", type: "sentence", shuffle: true, prompt: FORM_PROMPT,
          words: [CRAS(true), n("Cicerō", "nom", "Cicerō"), n("librōs", "acc", "liber"), AD(), n("frātrem", "acc", "frāter", { tag: "after ad" }), P(VT("geret", "gerō", "carry", "future"), ".")],
          translation: "Tomorrow Cicero <b>will carry</b> books to his brother.",
          options: cells([["fut.3s", "he / she / it will carry"], ["pres.3s", "he / she / it carries"], ["impf.3s", "he / she / it was carrying"], ["fut.3p", "they will carry"]]), answer: "fut.3s",
          whyNot: {
            "pres.3s": "The present would be <i>gerit</i>, with an <b>i</b>. <i>Geret</i> has an e, and <i>Crās</i> says “tomorrow”.",
            "impf.3s": "The imperfect would be <i>gerēbat</i>, with <b>-ēbā-</b>. <i>Geret</i> has no sign.",
            "fut.3p": "More than one would be <i>gerent</i>, with <b>-nt</b>. One Cicero: <b>-t</b>."
          },
          clues: [
            { say: "In the third family an <b>e</b> before <b>-t</b> is the future, and <i>Crās</i> says “tomorrow”.", eliminates: "pres.3s" },
            { say: "One Cicero: <b>-t</b>.", eliminates: "fut.3p" }
          ],
          why: "Read the vowel before <b>-t</b>: in the third family an <b>e</b> is the future. <i>ger-</i> + <b>-et</b>: <b>geret</b>, “he / she / it will carry”. <i>Crās</i> fits it." },
        { id: "c8-fin-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The king will lead the troops out of <u>the state</u>.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("cōpiās", "acc", "cōpiae"), E(), T(n("cīvitāte", "abl", "cīvitās", { tag: "after ē" })), P(v("dūcet", "dūcō", "will lead"), ".")],
          translation: "The king will lead the troops out of <b>the state</b>.",
          options: forms(["cīvitāte", "cīvitātem", "cīvitātis", "cīvitās"]), answer: "cīvitāte",
          whyNot: {
            "cīvitātem": "<i>Cīvitātem</i> is the accusative. <i>Ē</i>, like <i>ex</i>, takes the ablative.",
            "cīvitātis": "<i>Cīvitātis</i> means “of the state”. “Out of” is <i>ē</i> with the ablative.",
            "cīvitās": "<i>Cīvitās</i> is the nominative. After <i>ē</i> comes the ablative."
          },
          clues: [
            { say: "<i>Ē</i> takes the ablative, like <i>ex</i>.", eliminates: "cīvitātem" },
            { say: "“Out of the state”, not “of the state”.", eliminates: "cīvitātis" }
          ],
          why: "<i>Ē</i>, “out of”, takes the ablative: <i>cīvitāt-</i> + <b>-e</b>, <b>cīvitāte</b>. <i>Ē</i> stands before a consonant; before a vowel it is always <i>ex</i>." },
        { id: "c8-fin-14", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>trahō, trahere</i>, “drag”?",
          chart: chart("The <b>future</b> of <i>trahō</i>", ["traham", "trahēs", "trahet", "trahēmus", "trahētis", "trahent"], "3p",
            { caption: "The future of trahō", tense: "fut", verb: "ch08-traho" }),
          options: forms(["trahent", "trahunt", "trahēbant", "trahit"]), answer: "trahent",
          whyNot: {
            "trahunt": "<i>Trahunt</i> has <b>u</b> before <b>-nt</b>: the present. The chart is the future.",
            "trahēbant": "<i>Trahēbant</i> has <b>-ēbā-</b>: the imperfect. The chart is the future.",
            "trahit": "<i>Trahit</i> is the present, “he / she / it drags”. The empty row is “they”."
          },
          clues: [
            { say: "The third family’s future has an <b>e</b> before <b>-nt</b>, not a u.", eliminates: "trahunt" },
            { say: "The empty row is “they”: <b>-nt</b>.", eliminates: "trahit" }
          ],
          why: "Read the title: future. The third family’s future has <b>e</b> before <b>-nt</b>: <b>trahent</b>." },
        { id: "c8-fin-15", type: "sentence", shuffle: true, prompt: FORM_PROMPT,
          words: [n("Puer", "nom", "puer"), A(n("parvus", "nom", "parvus"), "puer"), TAMEN(), n("librōs", "acc", "liber"), P(VT("trahit", "trahō", "drag", "present"), ".")],
          translation: "The small boy nevertheless <b>drags</b> the books.",
          options: cells([["pres.3s", "he / she / it drags"], ["fut.3s", "he / she / it will drag"], ["pres.3p", "they drag"], ["impf.3s", "he / she / it was dragging"]]), answer: "pres.3s",
          whyNot: {
            "fut.3s": "The future would be <i>trahet</i>, with an <b>e</b>. <i>Trahit</i> has an i: the present.",
            "pres.3p": "More than one would be <i>trahunt</i>, with <b>-nt</b>. One boy: <b>-t</b>.",
            "impf.3s": "The imperfect would be <i>trahēbat</i>, with <b>-ēbā-</b>. <i>Trahit</i> has no sign."
          },
          clues: [
            { say: "In the third family an <b>i</b> before <b>-t</b> is the present.", eliminates: "fut.3s" },
            { say: "One boy: <b>-t</b>.", eliminates: "pres.3p" }
          ],
          why: "Read the vowel before <b>-t</b>: in the third family an <b>i</b> is the present. <i>trah-</i> + <b>-it</b>: <b>trahit</b>, “he / she / it drags”." }
      ]
    }
  ];

  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["8"] = {
    chapter: 8,
    grade: 6,
    title: "Third conjugation: <i>agō</i>, <i>agere</i>",
    bookTitle: "Third Conjugation: Present System",
    jobs: JOBS,
    method: [
      { title: "Find the verb", text: "-ēbā- or -bā- is the imperfect, -bi- the future. No sign in the third family? Read the vowel: i or u is now, e or ē is later, and -am is “I will”." },
      { title: "Who does it?", text: "The last letters say who: -ō or -m I, -s you (sg.), -t he / she / it, -mus we, -tis you (pl.), -nt they. Find the subject that matches." },
      { title: "Ask the questions", text: "After ad, ex or ē, which case? Then: whose? Who receives? What gets the action?" }
    ],
    /* the Notebook's word list: every word of chapter 8, and every older word of the sentences and questions */
    wordList: {
      intro: "Every Latin word of chapter 8, and every older word that the sentences and questions of these case files use, with its full dictionary entry. For a noun: the word, its genitive, its gender (m. = masculine, f. = feminine, n. = neuter) and its meaning. For a describing word: its three forms. For a verb: its principal parts. For a little word like ad or ex: the case it takes.",
      groups: [
        { title: "Chapter 8: verbs (principal parts)", items: [
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "grātiās agere", note: "with the dative", en: "to thank (someone); word for word, “to give thanks to”: the one thanked is in the dative" },
          { la: "dēmōnstrō, dēmōnstrāre, dēmōnstrāvī, dēmōnstrātum", en: "to point out, to show, to demonstrate" },
          { la: "discō, discere, didicī", en: "to learn (only three principal parts)" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach (it goes like <i>moneō</i>)" },
          { la: "dūcō, dūcere, dūxī, ductum", en: "to lead; to consider, to regard; to prolong (the order to one person is <i>dūc</i>)" },
          { la: "gerō, gerere, gessī, gestum", en: "to carry; to carry on, to manage, to conduct, to wage, to accomplish, to perform" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "trahō, trahere, trāxī, tractum", en: "to draw (pull), to drag; to derive, to acquire" },
          { la: "vincō, vincere, vīcī, victum", en: "to conquer, to overcome" }
        ] },
        { title: "Chapter 8: nouns", items: [
          { la: "Cicerō, Cicerōnis", note: "m.", en: "Cicero, the Roman writer" },
          { la: "cōpia, cōpiae", note: "f.", en: "abundance, supply" },
          { la: "cōpiae, cōpiārum", note: "f. (pl.)", en: "supplies, troops, forces" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "laus, laudis", note: "f.", en: "praise, glory, fame" },
          { la: "lībertās, lībertātis", note: "f.", en: "liberty" },
          { la: "ratiō, ratiōnis", note: "f.", en: "reckoning, account; reason, judgment, consideration; system; manner, method" },
          { la: "scrīptor, scrīptōris", note: "m.", en: "writer, author" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "victōria, victōriae", note: "f.", en: "victory" }
        ] },
        { title: "Chapter 8: other words", items: [
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "ex (or) ē", note: "preposition (takes the ablative)", en: "out of, from, from within; by reason of, on account of; after a number, of. <i>ē</i> only before a consonant; <i>ex</i> before a vowel or a consonant" },
          { la: "dum", en: "while, as long as, at the same time that; (+ subjunctive) until" },
          { la: "numquam", en: "never" },
          { la: "tamen", en: "nevertheless, still" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "īra, īrae", note: "f.", en: "anger" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "patria, patriae", note: "f.", en: "fatherland, native land, (one’s) country" },
          { la: "pecūnia, pecūniae", note: "f.", en: "money" },
          { la: "philosophia, philosophiae", note: "f.", en: "philosophy" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "rosa, rosae", note: "f.", en: "rose" },
          { la: "vīta, vītae", note: "f.", en: "life; mode of life" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "cīvitās, cīvitātis", note: "f.", en: "state, citizenship" },
          { la: "labor, labōris", note: "m.", en: "labor, work, toil; a work, production" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "virtūs, virtūtis", note: "f.", en: "manliness, courage; excellence, character, worth, virtue" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "līber, lībera, līberum", en: "free" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "meus, mea, meum", en: "my" },
          { la: "multus, multa, multum", en: "much, many" },
          { la: "noster, nostra, nostrum", en: "our, ours" },
          { la: "novus, nova, novum", en: "new; strange" },
          { la: "parvus, parva, parvum", en: "small, little" },
          { la: "pulcher, pulchra, pulchrum", en: "beautiful, handsome; fine" },
          { la: "vester, vestra, vestrum", en: "your, yours (more than one person’s)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" }
        ] },
        { title: "Older little words", items: [
          { la: "crās", en: "tomorrow" },
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; concerning, about" },
          { la: "in", note: "preposition (takes the ablative here)", en: "in, on" },
          { la: "post (+acc.)", en: "after, behind" },
          { la: "propter", note: "preposition (takes the accusative)", en: "because of, on account of" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" },
          { la: "sub (+abl., with verbs of rest)", en: "under, up under, close to (the foot of): staying there" },
          { la: "sub (+acc., with verbs of motion)", en: "under, up under, close to (the foot of): moving there" },
          { la: "tum", en: "then, at that time" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
