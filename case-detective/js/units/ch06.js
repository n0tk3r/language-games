/*!
 * Case Detective: the case files of Wheelock's chapter 6 (6th grade, Latin IA), unit "6".
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["6"] and has no other effect. The game loads it when a
 * player's casebook opens chapter 6 (js/courses.js lists it: { chapter: 6, grade: 6, src: "js/units/ch06.js" }).
 *
 * Strings named say / right / wrong / why / prompt / translation / hook / en (of the word list) / title (of
 * the unit and of a word-list group), and the texts in whyNot, may contain the inline tags <b>, <i> and <u>
 * only. Everything else is plain text: file titles and blurbs, the method, recap items, option labels and
 * subs, choices, a word's g and tag, a word-list note.
 *
 * Shape: the unit shape of js/units/ch03.js, ch04.js and ch05.js. Everything not listed there is as in CD_DATA
 * (js/data.js):
 *
 * CD_UNITS["6"] = {
 *   chapter: 6, grade: 6, title, bookTitle,
 *   jobs:     { pred }   the predicate nominative, exactly as js/units/ch04.js defines it (the same key, name
 *                        and texts, so the casebook's one job "pred" reads the same from either unit)
 *   method:   [{ title, text }] x3,
 *   (no charts: the Notebook's charts of chapter 6, sum and possum in three tenses, are drawn by the game; a
 *   briefing line of c6-sum and one of c6-possum point there)
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c6-sum     1  the imperfect and the future of sum in all six persons (eram, erō); erunt against erant,
 *                   eris against erās; the predicate nominative with erat and erit
 *     c6-possum  2  possum in three tenses and posse: pos- before s, pot- before a vowel; can, could, will be
 *                   able; with a training case on poterunt
 *     c6-inf     3  the complementary infinitive: possum and dēbeō with an infinitive; which word is the
 *                   infinitive; “we were able to save”
 *     c6-final   4  every job of the cases in sentences with sum and possum; liber “book” against līber “free”
 *   ]
 * }
 * The "Every noun" file (c6-nouns) is made by the game, after these.
 *
 * Words: chapters 1 to 6 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter, and every word-list entry is its full dictionary entry. Verbs: the present, imperfect and future and
 * the infinitive of the verbs of chapters 1 to 6 (sum and possum in all three tenses); no perfect (fuī and
 * potuī are named only as parts of a dictionary entry).
 *
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A card that names a tense
 * has the key of the tense: pres, impf, fut. A card that names a person, number and tense, or gives the
 * English of one form, has the key of that cell: "fut.3p" is the future, 3rd person plural (the cell keys of
 * js/verbdrill.js). A job card has the key of a case or of the job "pred".
 *
 * A verb that is itself the question (VT below) has as its meaning g the dictionary meaning only (“be”,
 * “be able”), so a tap on it never tells the tense or the person; its tag, shown after the answer, names the
 * tense. An infinitive has the tag "infinitive", except in a question that asks which word is the infinitive:
 * there no word has a tag that tells, and every verb shows its dictionary meaning only.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js. Tags: "describes X" (a describing word and its
 * noun), "says what X was / will be ..." (a predicate nominative and its subject), "adjective" (a predicate
 * adjective that is the question: after the answer its label reads "Predicate nominative" with "adjective"
 * under it), "infinitive", "after in", "after sine", and the tense of a verb that is the question.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* the meaning of each noun and describing word: shown when a word is tapped, so it never tells the case */
  var LEX = {
    "ager": "field, farm", "agricola": "farmer", "amīcus": "friend", "discipulus": "student, pupil",
    "fīlia": "daughter", "fīlius": "son", "liber": "book", "magister": "teacher", "mora": "delay",
    "nauta": "sailor", "patria": "country, fatherland", "poēta": "poet", "puella": "girl", "puer": "boy",
    "rosa": "rose", "vitium": "fault, vice",
    "Graecus": "Greek", "līber": "free", "meus": "my", "noster": "our", "salvus": "safe, sound", "tuus": "your"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun or describing word */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** an infinitive, with its meaning (“to save”) and its tag */
  function INF(form, lemma, gloss) { return { w: form, r: "verb", lemma: lemma, g: gloss, tag: "infinitive" }; }
  /** the verb that is the question: its dictionary meaning only, and its tense as the tag after the answer */
  function VT(form, lemma, meaning, tense) { return { w: form, r: "verb", lemma: lemma, g: meaning, t: true, tag: tense }; }
  /** a word without a case of its own to find (an adverb, a preposition, "not") */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }
  /** a describing word: its label names the noun it goes with */
  function A(word, noun) { word.tag = "describes " + noun; return word; }
  /** a predicate nominative: its label names the subject and the verb (“says what fīlius will be”) */
  function PR(word, subject, be) { word.tag = "says what " + subject + " " + be; return word; }
  function O() { return { w: "Ō", r: null, lemma: "Ō", g: "O! (calling out to someone)" }; }
  function IN() { return { w: "in", r: null, lemma: "in", g: "in, on" }; }
  function SINE() { return { w: "sine", r: null, lemma: "sine", g: "without" }; }
  function CRAS(capital) { return x(capital ? "Crās" : "crās", "crās", "tomorrow"); }
  function TUM(capital) { return x(capital ? "Tum" : "tum", "tum", "then, at that time"); }
  function NUNC() { return x("nunc", "nunc", "now"); }
  function IBI(capital) { return x(capital ? "Ibi" : "ibi", "ibi", "there"); }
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
  /* the jobs under the names the class uses; the case is the second line (as js/units/ch03.js) */
  var JOB_NAME = { nom: "Subject", gen: "Possession", dat: "Indirect object", acc: "Direct object", abl: "By, with, from", voc: "Direct address", pred: "Predicate nominative" };
  function jobs(keys) { return keys.map(function (k) { return { k: k, label: JOB_NAME[k], sub: CASE_NAME[k] }; }); }
  /* the same, with the predicate card named for a describing word (as js/units/ch04.js) */
  function adjJobs(keys) { return jobs(keys).map(function (o) { return o.k === "pred" ? { k: "pred", label: "Predicate adjective", sub: "Nominative" } : o; }); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* the three tenses, each with the English of the verb asked (en: { pres, impf, fut }) */
  var TENSE = { pres: "Present", impf: "Imperfect", fut: "Future" };
  function tenses(en) { return ["pres", "impf", "fut"].map(function (k) { return { k: k, label: TENSE[k], sub: en[k] }; }); }
  /* a cell: "fut.3p" -> "3rd plural, future" (the person, the number and the tense, short enough for a card) */
  var PERSON = { "1": "1st", "2": "2nd", "3": "3rd" }, NUMBER = { s: "singular", p: "plural" };
  var TENSE_LOW = { pres: "present", impf: "imperfect", fut: "future" };
  function cellName(key) { var t = key.split("."); return PERSON[t[1].charAt(0)] + " " + NUMBER[t[1].charAt(1)] + ", " + TENSE_LOW[t[0]]; }
  /** cards that name the person, number and tense of a form; list: [[cell, its English], ...] */
  function cells(list) { return list.map(function (p) { return { k: p[0], label: cellName(p[0]), sub: p[1] }; }); }
  /** cards that give the English of a form; list: [[cell, English], ...] */
  function meanings(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  /* the three -ae suspects of chapter 2 (data.js) */
  function aeSuspects() {
    return [
      { k: "gen", label: "Genitive singular", sub: "Whose is it?" },
      { k: "dat", label: "Dative singular", sub: "Who receives it?" },
      { k: "nom", label: "Nominative plural", sub: "Who does it? (more than one)" }
    ];
  }
  var TENSE_PROMPT = "Which tense is the highlighted verb?";
  var FORM_PROMPT = "What is the highlighted verb?";
  var JOB_PROMPT = "What job does the highlighted word do?";
  var AE_PROMPT = "What is the highlighted <b>-ae</b> word doing?";
  var INF_PROMPT = "Which word is the <b>infinitive</b>?";
  var GAP_PROMPT = " Which form fills the gap?";

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c6-sum", n: 1, title: "Was, Will Be",
      blurb: "erat or erit? erant or erunt? The past and the future of sum.",
      briefing: [
        { mood: "wave",
          say: "New chapter, and an old friend: <i>sum</i>! You know its present: <i>sum</i>, <i>es</i>, <i>est</i>. Chapter 6 gives it two more tenses: the <b>imperfect</b> and the <b>future</b>." },
        { mood: "point", point: "notebook",
          say: "The imperfect is <i>eram</i>, “I was”: <i>eram</i>, <i>erās</i>, <i>erat</i>, <i>erāmus</i>, <i>erātis</i>, <i>erant</i>. The future is <i>erō</i>, “I will be”: <i>erō</i>, <i>eris</i>, <i>erit</i>, <i>erimus</i>, <i>eritis</i>, <i>erunt</i>. Both charts are in your <b>Notebook</b>." },
        { mood: "think", show: "recap",
          say: "Both tenses start with <b>er-</b>, so look at the letter after it. Take <i>erunt</i>: is it “they were”, “they will be” or “they are”? Three suspects!" },
        { mood: "point",
          say: "The imperfect has an <b>a</b> after <b>er-</b>: <i>erat</i>, <i>erant</i>. The future has <b>ō</b>, <b>i</b> or <b>u</b>: <i>erō</i>, <i>erit</i>, <i>erunt</i>. With every tense of <i>sum</i>, the word for what the subject is stays <b>nominative</b>." },
        { mood: "search", say: "Let’s find out who was what. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: {
        kind: "suspects",
        items: [
          { k: "impf.3p", label: "3rd plural, imperfect", meaning: "they were", text: "erant: an a after er-" },
          { k: "fut.3p", label: "3rd plural, future", meaning: "they will be", text: "erunt: a u after er-" },
          { k: "pres.3p", label: "3rd plural, present", meaning: "they are", text: "sunt: no er- at all" }
        ]
      },
      questions: [
        { id: "c6-sum-1", type: "choice", shuffle: true,
          prompt: "Which form means “they <b>were</b>”?",
          options: forms(["erant", "erunt", "sunt", "erat"]), answer: "erant",
          whyNot: {
            "erunt": "<i>Erunt</i> is the future, “they will be”. It has a u after <b>er-</b>, not an a.",
            "sunt": "<i>Sunt</i> is the present, “they are”.",
            "erat": "<i>Erat</i> is “he / she / it was”: one person. “They” ends in <b>-nt</b>."
          },
          clues: [
            { say: "“Were” is the imperfect: an <b>a</b> comes after <b>er-</b>.", eliminates: "erunt" },
            { say: "“They” ends in <b>-nt</b>.", eliminates: "erat" }
          ],
          why: "<b>erant</b>, “they were”: <b>er-</b>, the a of the imperfect, and <b>-nt</b>, “they”." },
        { id: "c6-sum-2", type: "choice", shuffle: true,
          prompt: "What does <i>erunt</i> mean?",
          options: meanings([["fut.3p", "they will be"], ["impf.3p", "they were"], ["pres.3p", "they are"], ["fut.3s", "he / she / it will be"]]), answer: "fut.3p",
          whyNot: {
            "impf.3p": "“They were” would be <i>erant</i>, with an a.",
            "pres.3p": "“They are” would be <i>sunt</i>.",
            "fut.3s": "“He / she / it will be” would be <i>erit</i>, with <b>-t</b>."
          },
          clues: [
            { say: "After <b>er-</b> comes a <b>u</b>, not an a.", eliminates: "impf.3p" },
            { say: "<b>-nt</b> means “they”.", eliminates: "fut.3s" }
          ],
          why: "<b>erunt</b> is the future: “they will be”. It looks like <i>erant</i>, “they were”. Only the u tells them apart." },
        { id: "c6-sum-3", type: "choice", shuffle: false,
          prompt: "Which tense is <i>erās</i>?",
          options: tenses({ pres: "you (sg.) are", impf: "you (sg.) were", fut: "you (sg.) will be" }), answer: "impf",
          whyNot: {
            pres: "The present would be <i>es</i>, “you (sg.) are”.",
            fut: "The future would be <i>eris</i>, with an i: “you (sg.) will be”."
          },
          clues: [
            { say: "<i>Erās</i> starts with <b>er-</b>. The present <i>es</i> does not.", eliminates: "pres" },
            { say: "The letter after <b>er-</b> is an <b>a</b>. Which tense has it?" }
          ],
          why: "<b>erās</b> is the imperfect: “you (sg.) were”. The a after <b>er-</b> marks the imperfect, as in <i>eram</i> and <i>erant</i>." },
        { id: "c6-sum-4", type: "choice", shuffle: true,
          prompt: "What does <i>eris</i> mean?",
          options: meanings([["fut.2s", "you (sg.) will be"], ["impf.2s", "you (sg.) were"], ["fut.2p", "you (pl.) will be"], ["pres.2s", "you (sg.) are"]]), answer: "fut.2s",
          whyNot: {
            "impf.2s": "“You (sg.) were” would be <i>erās</i>.",
            "fut.2p": "“You (pl.) will be” would be <i>eritis</i>.",
            "pres.2s": "“You (sg.) are” would be <i>es</i>."
          },
          clues: [
            { say: "After <b>er-</b> comes an <b>i</b>: not the imperfect.", eliminates: "impf.2s" },
            { say: "A lone <b>-s</b> is one person: “you (sg.)”.", eliminates: "fut.2p" }
          ],
          why: "<b>eris</b>: <b>er-</b>, an i, <b>-s</b>: “you (sg.) will be”." },
        { id: "c6-sum-5", type: "choice", shuffle: true, prompt: FORM_PROMPT,
          words: [CRAS(true), n("discipulī", "nom", "discipulus"), IN(), n("agrō", "abl", "ager", { tag: "after in" }), P(VT("erunt", "sum", "be", "future"), ".")],
          translation: "Tomorrow the students <b>will be</b> in the field.",
          options: cells([["fut.3p", "they will be"], ["impf.3p", "they were"], ["fut.3s", "he / she / it will be"], ["pres.3p", "they are"]]), answer: "fut.3p",
          whyNot: {
            "impf.3p": "The imperfect would be <i>erant</i>, with an a. <i>Crās</i> means “tomorrow”.",
            "fut.3s": "“He / she / it will be” would be <i>erit</i>. The students are more than one.",
            "pres.3p": "The present would be <i>sunt</i>."
          },
          clues: [
            { say: "<i>Crās</i> means “tomorrow”, and a <b>u</b> comes after <b>er-</b>.", eliminates: "impf.3p" },
            { say: "<b>-nt</b>: more than one student.", eliminates: "fut.3s" }
          ],
          why: "<b>erunt</b> is 3rd plural, future. Tomorrow the students <b>will be</b> in the field." },
        { id: "c6-sum-6", type: "choice", shuffle: true, gap: true,
          prompt: "“At that time my daughter <u>was</u> there.”" + GAP_PROMPT,
          words: [TUM(true), n("fīlia", "nom", "fīlia"), A(n("mea", "nom", "meus"), "fīlia"), IBI(), T(P(v("erat", "sum", "was"), "."))],
          translation: "At that time my daughter <b>was</b> there.",
          options: forms(["erat", "erit", "erant", "est"]), answer: "erat",
          whyNot: {
            "erit": "<i>Erit</i> is the future, “he / she / it will be”.",
            "erant": "<i>Erant</i> is “they were”. One daughter: <b>-t</b>.",
            "est": "<i>Est</i> is the present, “he / she / it is”. The sentence says “was”."
          },
          clues: [
            { say: "“Was” is the imperfect: an <b>a</b> comes after <b>er-</b>.", eliminates: "erit" },
            { say: "One daughter, so the verb ends in <b>-t</b>.", eliminates: "erant" }
          ],
          why: "“Was” is the imperfect: <b>erat</b>, “he / she / it was”. <i>Tum</i> fits it." },
        { id: "c6-sum-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Fīlius", "nom", "fīlius"), A(n("meus", "nom", "meus"), "fīlius"), v("erit", "sum", "will be"), T(P(PR(n("nauta", "pred", "nauta"), "fīlius", "will be"), "."))],
          translation: "My son will be <b>a sailor</b>.",
          options: jobs(["pred", "nom", "acc", "gen"]), answer: "pred",
          whyNot: {
            nom: "The subject is <i>Fīlius</i>, my son.",
            acc: "<i>Erit</i> takes no direct object.",
            gen: "“Of the sailor” would be <i>nautae</i>."
          },
          clues: [
            { say: "<i>Erit</i> is a form of <i>sum</i>, and <i>sum</i> takes no direct object.", eliminates: "acc" },
            { say: "“Of the sailor” would end in <b>-ae</b>.", eliminates: "gen" }
          ],
          why: "My son = a sailor: <b>nauta</b> is the predicate nominative." },
        { id: "c6-sum-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy was <u>a student</u>.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), v("erat", "sum", "was"), T(P(PR(n("discipulus", "pred", "discipulus"), "puer", "was"), "."))],
          translation: "The boy was <b>a student</b>.",
          options: forms(["discipulus", "discipulum", "discipulī", "discipulōrum"]), answer: "discipulus",
          whyNot: {
            "discipulum": "<i>Discipulum</i> is a direct object. <i>Erat</i> takes none.",
            "discipulī": "<i>Discipulī</i> is more than one student, or “of the student”. The boy is one.",
            "discipulōrum": "<i>Discipulōrum</i> means “of the students”. The boy <b>was</b> a student."
          },
          clues: [
            { say: "After <i>erat</i> the noun is nominative, like the subject. Not <b>-um</b>.", eliminates: "discipulum" },
            { say: "<i>Erat</i> is singular: one boy, one student.", eliminates: "discipulī" }
          ],
          why: "The boy <b>was</b> a student: <b>discipulus</b>, nominative, like <i>Puer</i>." },
        { id: "c6-sum-9", type: "choice", shuffle: true,
          prompt: "Put <i>est</i> into the <b>future</b>. Keep the person: “he / she / it”.",
          options: forms(["erit", "erat", "erunt", "eris"]), answer: "erit",
          whyNot: {
            "erat": "<i>Erat</i> has an <b>a</b>: the imperfect, “he / she / it was”.",
            "erunt": "<i>Erunt</i> is the future, but <b>-nt</b> means “they”.",
            "eris": "<i>Eris</i> is the future, but <b>-s</b> means “you (sg.)”."
          },
          clues: [
            { say: "The future has <b>ō</b>, <b>i</b> or <b>u</b> after <b>er-</b>, never an a.", eliminates: "erat" },
            { say: "Keep the <b>-t</b> of <i>est</i>.", eliminates: "erunt" }
          ],
          why: "Same person, new tense: <i>est</i> becomes <b>erit</b>, “he / she / it will be”." },
        { id: "c6-sum-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Nautae", "nom", "nauta"), v("erunt", "sum", "(they) will be"), T(P(n("salvī", "pred", "salvus", { tag: "adjective" }), "."))],
          translation: "The sailors will be <b>safe</b>.",
          options: adjJobs(["pred", "nom", "acc", "gen"]), answer: "pred",
          whyNot: {
            nom: "The subject is <i>Nautae</i>. <i>Salvī</i> says what they will be.",
            acc: "<i>Erunt</i> takes no direct object. And that would be <i>salvōs</i>.",
            gen: "<i>Salvī</i> is not “of”: it says what the sailors will be."
          },
          clues: [
            { say: "<i>Erunt</i> is a form of <i>sum</i>: no direct object.", eliminates: "acc" },
            { say: "<i>Nautae</i> is the subject. One subject is enough.", eliminates: "nom" }
          ],
          why: "<b>salvī</b> says what the sailors will be: nominative plural, like <i>Nautae</i>." }
      ]
    },

    /* ============================ FILE 2 ============================ */
    {
      id: "c6-possum", n: 2, title: "I Can!",
      blurb: "possum, potes, potest: can, could, will be able.",
      briefing: [
        { mood: "wave",
          say: "Chapter 6’s big new verb is <i>possum</i>, “I can” or “I am able”. Good news: it is just <i>sum</i> with <b>pot-</b> in front!" },
        { mood: "point",
          say: "Before an <b>s</b>, <b>pot-</b> turns into <b>pos-</b>: <i>possum</i>, <i>possumus</i>, <i>possunt</i>. Before a vowel it stays <b>pot-</b>: <i>potes</i>, <i>potest</i>, <i>potestis</i>." },
        { mood: "think", point: "notebook",
          say: "The other tenses go like <i>eram</i> and <i>erō</i>: <i>poteram</i>, “I could” or “I was able”; <i>poterō</i>, “I will be able”. All three tenses are in your <b>Notebook</b>." },
        { mood: "point", show: "recap",
          say: "Take <i>poterunt</i>: can, could, or will be able? Cover <b>pot-</b> and read what is left, as you would read <i>sum</i>." },
        { mood: "search", say: "Watch my method on a training case first." }
      ],
      recap: {
        kind: "suspects",
        items: [
          { k: "pres.3p", label: "3rd plural, present", meaning: "they can / are able", text: "possunt: pos- + sunt" },
          { k: "impf.3p", label: "3rd plural, imperfect", meaning: "they could / were able", text: "poterant: pot- + erant" },
          { k: "fut.3p", label: "3rd plural, future", meaning: "they will be able", text: "poterunt: pot- + erunt" }
        ]
      },
      training: {
        id: "c6-possum-training",
        title: "Training case: poterant or poterunt?",
        words: [
          CRAS(true),
          n("discipulī", "nom", "discipulus"),
          n("librōs", "acc", "liber"),
          INF("servāre", "servō", "to save"),
          P(VT("poterunt", "possum", "be able", "future"), ".")
        ],
        translation: "Tomorrow the students <b>will be able</b> to save the books.",
        suspects: cells([["pres.3p", "they can / are able"], ["impf.3p", "they could / were able"], ["fut.3p", "they will be able"]]),
        steps: [
          { id: "meet", kind: "say", mood: "point",
            say: "Our mystery word is <b>poterunt</b>. Three suspects: “they can”, “they could” or “they will be able”. First, split it." },
          { id: "split", kind: "pick", mood: "think", eliminates: "pres.3p",
            say: "Cover <b>pot-</b> at the front. What is left?",
            choices: [{ label: "erunt", correct: true }, { label: "sunt" }],
            right: "Right: <i>pot-</i> + <i>erunt</i>. The present would be <i>possunt</i>: <i>pos-</i> + <i>sunt</i>. One suspect ruled out!",
            wrong: "Look again: after <b>pot-</b> come the letters <i>erunt</i>. <i>Possunt</i>, with <i>sunt</i>, would be the present." },
          { id: "vowel", kind: "pick", mood: "think", eliminates: "impf.3p",
            say: "Now read <i>erunt</i> as a form of <i>sum</i>. Is the letter after <b>er-</b> an a or a u?",
            choices: [{ label: "A u: erunt, the future", correct: true }, { label: "An a: erant, the imperfect" }],
            right: "Yes, <i>erunt</i>: “they will be”. <i>Poterant</i>, with an a, would be “they could”. Another suspect ruled out!",
            wrong: "Look at the letter after <b>er-</b>: it is a <b>u</b>. <i>Poterant</i>, with an a, would be the imperfect." },
          { id: "when", kind: "tap", mood: "search", target: 0, reveal: [0],
            say: "A good detective checks the rest of the story too. Tap the word that tells <b>when</b>.",
            right: "<b>Crās</b>, “tomorrow”. That fits the future.",
            wrong: "That word does not tell when. Try the first word of the sentence." },
          { id: "verdict", kind: "answer", mood: "proud", answer: "fut.3p", reveal: [4],
            say: "Only one suspect is left. What is <b>poterunt</b>?",
            right: "Case closed! <b>poterunt</b> is 3rd plural, future: tomorrow the students <b>will be able</b> to save the books.",
            wrong: "That suspect has been ruled out. Pick the one still standing." }
        ],
        outro: { mood: "proud", say: "That is my method for <i>possum</i>: cover <b>pot-</b> or <b>pos-</b> and read the rest as <i>sum</i>. <i>Possunt</i>: they can. <i>Poterant</i>: they could. <i>Poterunt</i>: they will be able. Now you try!" }
      },
      questions: [
        { id: "c6-possum-1", type: "choice", shuffle: true,
          prompt: "Which form means “we can”?",
          options: forms(["possumus", "potestis", "possunt", "poterāmus"]), answer: "possumus",
          whyNot: {
            "potestis": "<i>Potestis</i> is “you (pl.) can”: <b>-tis</b>.",
            "possunt": "<i>Possunt</i> is “they can”: <b>-nt</b>.",
            "poterāmus": "<i>Poterāmus</i> is the imperfect, “we could” or “we were able”."
          },
          clues: [
            { say: "“Can” is the present: <i>pos-</i> or <i>pot-</i> with the present of <i>sum</i>. <i>Erāmus</i> is not the present.", eliminates: "poterāmus" },
            { say: "“We” ends in <b>-mus</b>, as in <i>sumus</i>.", eliminates: "possunt" }
          ],
          why: "<b>possumus</b> is <i>pos-</i> + <i>sumus</i>, “we are”: “we can” or “we are able”. Before the s of <i>sumus</i>, <b>pot-</b> turns into <b>pos-</b>." },
        { id: "c6-possum-2", type: "choice", shuffle: true,
          prompt: "In which form does <b>pot-</b> turn into <b>pos-</b>?",
          options: forms(["possunt", "potest", "potestis", "poterant"]), answer: "possunt",
          whyNot: {
            "potest": "<i>Potest</i> is <b>pot-</b> + <i>est</i>. <i>Est</i> starts with a vowel, so <b>pot-</b> stays.",
            "potestis": "<i>Potestis</i> is <b>pot-</b> + <i>estis</i>: a vowel again.",
            "poterant": "<i>Poterant</i> is <b>pot-</b> + <i>erant</i>. The imperfect always keeps <b>pot-</b>."
          },
          clues: [
            { say: "<b>pot-</b> turns into <b>pos-</b> only before an <b>s</b>. <i>Est</i> starts with an e.", eliminates: "potest" },
            { say: "The imperfect adds <i>eram</i>, <i>erat</i>, <i>erant</i>: a vowel always follows <b>pot-</b>.", eliminates: "poterant" }
          ],
          why: "<b>possunt</b> is <i>pos-</i> + <i>sunt</i>, “they can”. Before the s of <i>sunt</i>, <b>pot-</b> turns into <b>pos-</b>." },
        { id: "c6-possum-3", type: "choice", shuffle: true,
          prompt: "What does <i>poterat</i> mean?",
          options: meanings([["impf.3s", "he / she / it was able"], ["fut.3s", "he / she / it will be able"], ["pres.3s", "he / she / it can"], ["impf.3p", "they were able"]]), answer: "impf.3s",
          whyNot: {
            "fut.3s": "“He / she / it will be able” would be <i>poterit</i>, with an i.",
            "pres.3s": "“He / she / it can” would be <i>potest</i>.",
            "impf.3p": "“They were able” would be <i>poterant</i>, with <b>-nt</b>."
          },
          clues: [
            { say: "Cover <b>pot-</b>: <i>erat</i> is left, with an <b>a</b>.", eliminates: "fut.3s" },
            { say: "A lone <b>-t</b> is one person.", eliminates: "impf.3p" }
          ],
          why: "<b>poterat</b> is <i>pot-</i> + <i>erat</i>: “he / she / it was able” or “could”." },
        { id: "c6-possum-4", type: "choice", shuffle: false,
          prompt: "Which tense is <i>poterimus</i>?",
          options: tenses({ pres: "we can, are able", impf: "we could, were able", fut: "we will be able" }), answer: "fut",
          whyNot: {
            pres: "The present would be <i>possumus</i>, with <i>sumus</i>.",
            impf: "The imperfect would be <i>poterāmus</i>, with an a after <b>er-</b>."
          },
          clues: [
            { say: "Cover <b>pot-</b>: <i>erimus</i> is left, not <i>sumus</i>.", eliminates: "pres" },
            { say: "<i>Erimus</i> or <i>erāmus</i>? Look at the letter after <b>er-</b>." }
          ],
          why: "<b>poterimus</b> is <i>pot-</i> + <i>erimus</i>, “we will be”. So it means “we will be able”." },
        { id: "c6-possum-5", type: "choice", shuffle: true, prompt: FORM_PROMPT,
          words: [n("Puellae", "nom", "puella"), n("librōs", "acc", "liber"), NUNC(), INF("servāre", "servō", "to save"), P(VT("possunt", "possum", "be able", "present"), ".")],
          translation: "The girls <b>can</b> save the books now.",
          options: cells([["pres.3p", "they can"], ["impf.3p", "they could"], ["fut.3p", "they will be able"], ["pres.1p", "we can"]]), answer: "pres.3p",
          whyNot: {
            "impf.3p": "The imperfect would be <i>poterant</i>.",
            "fut.3p": "The future would be <i>poterunt</i>.",
            "pres.1p": "“We can” would be <i>possumus</i>."
          },
          clues: [
            { say: "<i>Nunc</i> means “now”. Cover <b>pos-</b>: <i>sunt</i> is left, a present.", eliminates: "fut.3p" },
            { say: "<b>-nt</b> is “they”: the girls.", eliminates: "pres.1p" }
          ],
          why: "<b>possunt</b>: <i>pos-</i> + <i>sunt</i>, “they can”." },
        { id: "c6-possum-6", type: "choice", shuffle: true, gap: true,
          prompt: "“Tomorrow I <u>will be able</u> to help the boys.”" + GAP_PROMPT,
          words: [CRAS(true), n("puerōs", "acc", "puer"), INF("iuvāre", "iuvō", "to help"), T(P(v("poterō", "possum", "I will be able"), "."))],
          translation: "Tomorrow I <b>will be able</b> to help the boys.",
          options: forms(["poterō", "poteram", "possum", "poterit"]), answer: "poterō",
          whyNot: {
            "poteram": "<i>Poteram</i> is the imperfect, “I was able”. <i>Crās</i> needs the future.",
            "possum": "<i>Possum</i> is the present, “I can”.",
            "poterit": "<i>Poterit</i> is “he / she / it will be able”. “I” ends in <b>-ō</b> here."
          },
          clues: [
            { say: "<i>Crās</i>, “tomorrow”: the future, like <i>erō</i>.", eliminates: "poteram" },
            { say: "“I” ends in <b>-ō</b> or <b>-m</b>, never <b>-t</b>.", eliminates: "poterit" }
          ],
          why: "“I will be able” is <b>poterō</b>: <i>pot-</i> + <i>erō</i>, “I will be”." },
        { id: "c6-possum-7", type: "choice", shuffle: true,
          prompt: "Put <i>potest</i> into the <b>imperfect</b>. Keep the person: “he / she / it”.",
          options: forms(["poterat", "poterit", "poterant", "poterās"]), answer: "poterat",
          whyNot: {
            "poterit": "<i>Poterit</i> has an i: the future, “he / she / it will be able”.",
            "poterant": "<i>Poterant</i> is the imperfect, but <b>-nt</b> means “they”.",
            "poterās": "<i>Poterās</i> is the imperfect, but <b>-s</b> means “you (sg.)”."
          },
          clues: [
            { say: "The imperfect has an <b>a</b> after <b>er-</b>, like <i>erat</i>.", eliminates: "poterit" },
            { say: "Keep the <b>-t</b> of <i>potest</i>.", eliminates: "poterant" }
          ],
          why: "<i>Potest</i> becomes <b>poterat</b>, <i>pot-</i> + <i>erat</i>: “he / she / it could”." },
        { id: "c6-possum-8", type: "choice", shuffle: true,
          prompt: "Which form is the infinitive, “to be able”?",
          options: forms(["posse", "possum", "potest", "possunt"]), answer: "posse",
          whyNot: {
            "possum": "<i>Possum</i> is “I can”: the first part of the dictionary entry.",
            "potest": "<i>Potest</i> is “he / she / it can”. Its <b>-t</b> names a person.",
            "possunt": "<i>Possunt</i> is “they can”. Its <b>-nt</b> names a person."
          },
          clues: [
            { say: "An infinitive names no person: no <b>-t</b>, no <b>-nt</b>.", eliminates: "possunt" },
            { say: "The infinitive is the second part of a dictionary entry, as <i>esse</i> is of <i>sum</i>.", eliminates: "possum" }
          ],
          why: "<b>posse</b> means “to be able”. It is the second part of the entry <i>possum, posse, potuī</i>, as <i>esse</i> is of <i>sum, esse</i>." },
        { id: "c6-possum-9", type: "choice", shuffle: false, prompt: TENSE_PROMPT,
          words: [TUM(true), n("agricolae", "nom", "agricola"), n("moram", "acc", "mora"), INF("tolerāre", "tolerō", "to bear"), NON(), P(VT("poterant", "possum", "be able", "imperfect"), ".")],
          translation: "At that time the farmers <b>could</b> not bear the delay.",
          options: tenses({ pres: "can, are able", impf: "could, were able", fut: "will be able" }), answer: "impf",
          whyNot: {
            pres: "The present would be <i>possunt</i>, with <i>sunt</i>.",
            fut: "The future would be <i>poterunt</i>, with a u after <b>er-</b>."
          },
          clues: [
            { say: "Cover <b>pot-</b>: <i>erant</i> is left, not <i>sunt</i>.", eliminates: "pres" },
            { say: "<i>Tum</i> means “then, at that time”. Is the letter after <b>er-</b> an a or a u?" }
          ],
          why: "<b>poterant</b> is <i>pot-</i> + <i>erant</i>: the imperfect, “they could”." },
        { id: "c6-possum-10", type: "choice", shuffle: true,
          prompt: "What does <i>potestis</i> mean?",
          options: meanings([["pres.2p", "you (pl.) can"], ["pres.2s", "you (sg.) can"], ["pres.3p", "they can"], ["impf.2p", "you (pl.) could"]]), answer: "pres.2p",
          whyNot: {
            "pres.2s": "“You (sg.) can” would be <i>potes</i>.",
            "pres.3p": "“They can” would be <i>possunt</i>.",
            "impf.2p": "“You (pl.) could” would be <i>poterātis</i>."
          },
          clues: [
            { say: "<b>-tis</b> is “you (pl.)”: more than one.", eliminates: "pres.2s" },
            { say: "Cover <b>pot-</b>: <i>estis</i> is left, the present of <i>sum</i>.", eliminates: "impf.2p" }
          ],
          why: "<b>potestis</b> is <i>pot-</i> + <i>estis</i>, “you (pl.) are”. So it means “you (pl.) can” or “you (pl.) are able”." }
      ]
    },

    /* ============================ FILE 3 ============================ */
    {
      id: "c6-inf", n: 3, title: "Can Do: the Infinitive",
      blurb: "possum and dēbeō need a partner: an infinitive like servāre.",
      briefing: [
        { mood: "wave",
          say: "Some verbs need a partner. <i>Possumus</i>, “we can”: can do what? <i>Librōs servāre possumus</i>, “We can save the books.”" },
        { mood: "point", show: "recap",
          say: "The partner is an <b>infinitive</b>, the “to” form of a verb: <i>servāre</i>, “to save”; <i>monēre</i>, “to warn”; <i>esse</i>, “to be”. It completes the verb, so the book calls it the <b>complementary infinitive</b>." },
        { mood: "think",
          say: "<i>Dēbeō</i> takes one too. With an infinitive it means “ought” or “must”: <i>Patriam servāre dēbēmus</i>, “We ought to save our country.” The infinitive never says who or when. The other verb does." },
        { mood: "point",
          say: "Most infinitives end in <b>-re</b>: <i>servāre</i>, <i>monēre</i>. Two you know do not: <i>esse</i> and <i>posse</i>. The infinitive’s direct object is still accusative: <i>librōs servāre</i>." },
        { mood: "search", say: "Find the infinitive, then the verb that needs it. Let’s go!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "possum or dēbeō says who and when; the infinitive says what." },
          { k: "nom", text: "Subject: it matches possum or dēbeō." },
          { k: "acc", text: "Direct object: the infinitive’s, as in librōs servāre." }
        ]
      },
      questions: [
        { id: "c6-inf-1", type: "choice", shuffle: false, prompt: INF_PROMPT,
          words: [n("Librōs", "acc", "liber"), v("servāre", "servō", "save"), P(v("possumus", "possum", "be able"), ".")],
          translation: "We can save the books.",
          options: forms(["Librōs", "servāre", "possumus"]), answer: "servāre",
          whyNot: {
            "Librōs": "<i>Librōs</i> is a noun: the books, the direct object.",
            "possumus": "<i>Possumus</i> has a person: <b>-mus</b>, “we”. An infinitive has none."
          },
          clues: [
            { say: "An infinitive names no person: no <b>-mus</b>, no <b>-t</b>.", eliminates: "possumus" },
            { say: "Most infinitives end in <b>-re</b>." }
          ],
          why: "<b>servāre</b>, “to save”, completes <i>possumus</i>: “we can save”. It is the second part of <i>servō, servāre</i>." },
        { id: "c6-inf-2", type: "choice", shuffle: true,
          prompt: "What does <i>vocāre poterant</i> mean?",
          options: meanings([["impf.3p", "they could call"], ["pres.3p", "they can call"], ["fut.3p", "they will be able to call"], ["impf.1p", "we could call"]]), answer: "impf.3p",
          whyNot: {
            "pres.3p": "“They can call” would be <i>vocāre possunt</i>.",
            "fut.3p": "“They will be able to call” would be <i>vocāre poterunt</i>.",
            "impf.1p": "“We could call” would be <i>vocāre poterāmus</i>."
          },
          clues: [
            { say: "<i>Poterant</i> is <i>pot-</i> + <i>erant</i>: an a, so not the future.", eliminates: "fut.3p" },
            { say: "<b>-nt</b> is “they”.", eliminates: "impf.1p" }
          ],
          why: "<i>Poterant</i>, “they could”, and <i>vocāre</i>, “to call”: <b>they could call</b>." },
        { id: "c6-inf-3", type: "choice", shuffle: true,
          prompt: "How do you say “we <u>were able</u> to save”?",
          options: forms(["servāre poterāmus", "servāre poterimus", "servāre possumus", "servābāmus"]), answer: "servāre poterāmus",
          whyNot: {
            "servāre poterimus": "<i>Poterimus</i> has an i: “we will be able”.",
            "servāre possumus": "<i>Possumus</i> is the present: “we can”.",
            "servābāmus": "<i>Servābāmus</i> is “we were saving”, with no <i>possum</i>."
          },
          clues: [
            { say: "“Were able” needs <i>possum</i> and an infinitive: two words.", eliminates: "servābāmus" },
            { say: "“Were able” is the imperfect: an <b>a</b> after <b>er-</b>.", eliminates: "servāre poterimus" }
          ],
          why: "“We were able” is <i>poterāmus</i>; “to save” is <i>servāre</i>: <b>servāre poterāmus</b>." },
        { id: "c6-inf-4", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Discipulī", "nom", "discipulus"), T(n("librōs", "acc", "liber")), INF("servāre", "servō", "to save"), P(v("poterant", "possum", "(they) were able"), ".")],
          translation: "The students were able to save <b>the books</b>.",
          options: jobs(["acc", "nom", "gen", "dat"]), answer: "acc",
          whyNot: {
            nom: "The subject is <i>Discipulī</i>. <i>Librōs</i>, with <b>-ōs</b>, gets the action.",
            gen: "“Of the books” would be <i>librōrum</i>.",
            dat: "“To the books” would be <i>librīs</i>. Nobody gives anything."
          },
          clues: [
            { say: "<b>-ōs</b> is the ending of a direct object, as in <i>puerōs</i>.", eliminates: "nom" },
            { say: "Saving is not giving: nobody receives anything.", eliminates: "dat" }
          ],
          why: "What were the students able to save? <b>librōs</b>, the books: the direct object of <i>servāre</i>." },
        { id: "c6-inf-5", type: "choice", shuffle: true, prompt: FORM_PROMPT,
          words: [n("Patriam", "acc", "patria"), A(n("nostram", "acc", "noster"), "patriam"), INF("cōnservāre", "cōnservō", "to preserve"), P(VT("dēbent", "dēbeō", "owe; ought, must", "present"), ".")],
          translation: "<b>They ought</b> to preserve our country.",
          options: cells([["pres.3p", "they ought"], ["pres.3s", "he / she / it ought"], ["pres.1p", "we ought"], ["pres.2p", "you (pl.) ought"]]), answer: "pres.3p",
          whyNot: {
            "pres.3s": "“He / she / it” would be <i>dēbet</i>.",
            "pres.1p": "“We ought” would be <i>dēbēmus</i>.",
            "pres.2p": "“You (pl.)” would be <i>dēbētis</i>."
          },
          clues: [
            { say: "The last letters are <b>-nt</b>, not a lone <b>-t</b>.", eliminates: "pres.3s" },
            { say: "“We” would end in <b>-mus</b>, as in <i>sumus</i>.", eliminates: "pres.1p" }
          ],
          why: "<b>dēbent</b>: <b>-nt</b>, “they ought”." },
        { id: "c6-inf-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys can <u>help</u> the farmer.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), n("agricolam", "acc", "agricola"), T(INF("iuvāre", "iuvō", "to help")), P(v("possunt", "possum", "(they) can"), ".")],
          translation: "The boys can <b>help</b> the farmer.",
          options: forms(["iuvāre", "iuvant", "iuvābunt", "iuvat"]), answer: "iuvāre",
          whyNot: {
            "iuvant": "<i>Iuvant</i> is “they help”. <i>Possunt</i> needs an infinitive.",
            "iuvābunt": "<i>Iuvābunt</i> is “they will help”. It has a person and a tense of its own.",
            "iuvat": "<i>Iuvat</i> is “he / she / it helps”. <i>Possunt</i> needs an infinitive."
          },
          clues: [
            { say: "<i>Possunt</i> already says who and when. Its partner has no ending for a person.", eliminates: "iuvābunt" },
            { say: "<i>Iuvat</i> ends in <b>-t</b>, a person. The infinitive has none.", eliminates: "iuvat" }
          ],
          why: "<i>Possunt</i> needs an infinitive: <b>iuvāre</b>, “to help”." },
        { id: "c6-inf-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Magistrō", "dat", "magister")), n("librōs", "acc", "liber"), INF("dare", "dō", "to give"), P(v("dēbēmus", "dēbeō", "we ought"), ".")],
          translation: "We ought to give books <b>to the teacher</b>.",
          options: jobs(["dat", "abl", "nom", "acc"]), answer: "dat",
          whyNot: {
            abl: "<i>Dare</i> is a giving verb: <i>Magistrō</i> receives, so it is not “by, with, from”.",
            nom: "<i>Dēbēmus</i> ends in <b>-mus</b>: “we” are the subject.",
            acc: "<i>Librōs</i> is what gets given."
          },
          clues: [
            { say: "<i>Dare</i>, “to give”, is a giving verb, and giving needs a receiver.", eliminates: "abl" },
            { say: "<i>Dēbēmus</i>: “we” do the giving.", eliminates: "nom" }
          ],
          why: "The books are given, and <b>Magistrō</b> receives them: dative." },
        { id: "c6-inf-8", type: "choice", shuffle: false, prompt: INF_PROMPT,
          words: [n("Puer", "nom", "puer"), PR(n("poēta", "pred", "poēta"), "puer", "can be"), v("esse", "sum", "be"), P(v("potest", "possum", "be able"), ".")],
          translation: "The boy can be a poet.",
          options: forms(["Puer", "poēta", "esse", "potest"]), answer: "esse",
          whyNot: {
            "Puer": "<i>Puer</i> is a noun: the boy, the subject.",
            "poēta": "<i>Poēta</i> is a noun: it says what the boy can be.",
            "potest": "<i>Potest</i> has a person: <b>-t</b>, “he / she / it”."
          },
          clues: [
            { say: "An infinitive has no person: no <b>-t</b>.", eliminates: "potest" },
            { say: "A noun is never an infinitive, even when it says what the subject is.", eliminates: "poēta" }
          ],
          why: "<b>esse</b>, “to be”, completes <i>potest</i>. Not every infinitive ends in <b>-re</b>!" },
        { id: "c6-inf-9", type: "sentence", shuffle: false, prompt: AE_PROMPT,
          words: [T(n("Nautae", "nom", "nauta")), IBI(), INF("esse", "sum", "to be"), NON(), P(v("possunt", "possum", "(they) can"), ".")],
          translation: "<b>The sailors</b> cannot be there.",
          options: aeSuspects(), answer: "nom",
          whyNot: {
            gen: "Nothing here is “the sailor’s”: there is no other noun.",
            dat: "Nobody gives anything here."
          },
          clues: [
            { say: "<i>Esse</i> is not a giving verb: nobody receives anything.", eliminates: "dat" },
            { say: "<i>Possunt</i> means “they can”. Who can? Look for a plural subject." }
          ],
          why: "<b>Nautae</b> is the subject of <i>possunt</i>." },
        { id: "c6-inf-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [O(), T(P(n("discipulī", "voc", "discipulus"), ",")), n("magistrum", "acc", "magister"), INF("iuvāre", "iuvō", "to help"), P(v("dēbētis", "dēbeō", "you (pl.) ought"), ".")],
          translation: "<b>O students</b>, you (pl.) ought to help the teacher.",
          options: jobs(["voc", "nom", "gen", "acc"]), answer: "voc",
          whyNot: {
            nom: "<i>Dēbētis</i>, “you (pl.) ought”: the students are talked to.",
            gen: "Nothing here belongs to the students. <i>Ō</i> calls them.",
            acc: "The one who gets help is <i>magistrum</i>."
          },
          clues: [
            { say: "<i>Ō</i> and the comma: someone is being called.", eliminates: "gen" },
            { say: "<i>Magistrum</i>, with <b>-um</b>, is the direct object.", eliminates: "acc" }
          ],
          why: "<i>Ō discipulī</i>: the students are spoken to. Direct address, the vocative." }
      ]
    },

    /* ============================ FILE 4 ============================ */
    {
      id: "c6-final", n: 4, title: "Final Files: Chapter 6",
      blurb: "sum, possum and every job, mixed. And liber or līber?",
      briefing: [
        { mood: "wave", say: "Last file of chapter 6, detective! Every sentence here has <i>sum</i> or <i>possum</i> in it, in any of three tenses." },
        { mood: "point", show: "recap",
          say: "The jobs have not changed. With <i>sum</i>, the word that says what the subject is stays nominative. With <i>possum</i>, find the infinitive and its direct object." },
        { mood: "think",
          say: "One more trap. <i>Liber</i>, <i>librī</i> is a <b>book</b>: it drops its e. <i>Līber</i>, <i>lībera</i>, <i>līberum</i>, with a long ī, means <b>free</b>: it keeps its e." },
        { mood: "proud", say: "Solve this one and chapter 6 is closed. Let’s go!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "Subject: who is it about? It matches the verb’s ending." },
          { k: "pred", text: "With sum: what the subject is, was or will be." },
          { k: "acc", text: "Direct object: what gets the action?" },
          { k: "dat", text: "Indirect object: who receives it?" },
          { k: "gen", text: "Possession: whose is it?" },
          { k: "abl", text: "By, with or from what? Also after in and sine." },
          { k: "voc", text: "Direct address: who is being talked to?" }
        ]
      },
      questions: [
        { id: "c6-fin-1", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [O(), T(P(n("amīce", "voc", "amīcus"), ",")), n("liber", "nom", "liber"), A(n("tuus", "nom", "tuus"), "liber"), v("erat", "sum", "was"), P(IBI(), ".")],
          translation: "<b>O friend</b>, your book was there.",
          options: jobs(["voc", "nom", "gen", "dat"]), answer: "voc",
          whyNot: {
            nom: "The subject is <i>liber</i>, your book.",
            gen: "“Of the friend” would be <i>amīcī</i>.",
            dat: "“To the friend” would be <i>amīcō</i>. Nobody gives anything."
          },
          clues: [
            { say: "<i>Ō</i> and the comma: someone is being called.", eliminates: "gen" },
            { say: "<i>Erat</i> has one subject: <i>liber</i>, the book.", eliminates: "nom" }
          ],
          why: "<i>Ō amīce</i>: the friend is spoken to. The vocative, with <b>-e</b>." },
        { id: "c6-fin-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The girls will be <u>free</u>.”" + GAP_PROMPT,
          words: [n("Puellae", "nom", "puella"), v("erunt", "sum", "(they) will be"), T(P(PR(n("līberae", "pred", "līber"), "puellae", "will be"), "."))],
          translation: "The girls will be <b>free</b>.",
          options: forms(["līberae", "librī", "līberī", "lībera"]), answer: "līberae",
          whyNot: {
            "librī": "<i>Librī</i>, with a short i and no e, comes from <i>liber</i>, “book”.",
            "līberī": "<i>Līberī</i> is masculine. <i>Puellae</i> are feminine.",
            "lībera": "For one girl it would be <i>lībera</i>. Here there are more than one."
          },
          clues: [
            { say: "“Free” is <i>līber</i>, with a long ī, and it keeps its e.", eliminates: "librī" },
            { say: "<i>Puellae</i> is feminine plural, and <i>erunt</i> says “they”.", eliminates: "lībera" }
          ],
          why: "<b>līberae</b>: feminine nominative plural, like <i>Puellae</i>." },
        { id: "c6-fin-3", type: "sentence", shuffle: false, prompt: AE_PROMPT,
          words: [n("Librōs", "acc", "liber"), T(n("poētae", "gen", "poēta")), INF("vidēre", "videō", "to see"), P(v("poterātis", "possum", "you (pl.) were able"), ".")],
          translation: "You (pl.) were able to see the books <b>of the poet</b>.",
          options: aeSuspects(), answer: "gen",
          whyNot: {
            dat: "Seeing is not giving: nobody receives anything.",
            nom: "<i>Poterātis</i> ends in <b>-tis</b>: “you (pl.)” are the subject."
          },
          clues: [
            { say: "<i>Poterātis</i> is “you (pl.) were able”: the subject is “you (pl.)”.", eliminates: "nom" },
            { say: "Seeing is not giving. Whose books are they?" }
          ],
          why: "<b>poētae</b> tells whose books: genitive, “of the poet”." },
        { id: "c6-fin-4", type: "choice", shuffle: false, prompt: TENSE_PROMPT,
          words: [TUM(true), n("agricolae", "nom", "agricola"), PR(n("salvī", "pred", "salvus"), "agricolae", "were"), P(VT("erant", "sum", "be", "imperfect"), ".")],
          translation: "At that time the farmers <b>were</b> safe.",
          options: tenses({ pres: "are", impf: "were", fut: "will be" }), answer: "impf",
          whyNot: {
            pres: "The present would be <i>sunt</i>.",
            fut: "The future would be <i>erunt</i>, with a u."
          },
          clues: [
            { say: "<i>Erant</i> starts with <b>er-</b>, so it is not the present <i>sunt</i>.", eliminates: "pres" },
            { say: "<i>Tum</i> means “at that time”. Is the letter after <b>er-</b> an a or a u?" }
          ],
          why: "<b>erant</b> is the imperfect: “they were”. <i>Erunt</i>, with a u, would be “they will be”." },
        { id: "c6-fin-5", type: "sentence", shuffle: false, prompt: AE_PROMPT,
          words: [T(n("Puellae", "dat", "puella")), n("rosās", "acc", "rosa"), INF("dare", "dō", "to give"), P(v("poterimus", "possum", "we will be able"), ".")],
          translation: "We will be able to give roses <b>to the girl</b>.",
          options: aeSuspects(), answer: "dat",
          whyNot: {
            gen: "Then nobody would get the roses.",
            nom: "<i>Poterimus</i> ends in <b>-mus</b>: “we” are the subject."
          },
          clues: [
            { say: "<i>Poterimus</i> is “we will be able”. So the subject is “we”.", eliminates: "nom" },
            { say: "<i>Dare</i>, “to give”, needs a receiver." }
          ],
          why: "<b>Puellae</b>: dative, “to the girl”." },
        { id: "c6-fin-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Vitia", "acc", "vitium")), A(n("nostra", "acc", "noster"), "vitia"), INF("superāre", "superō", "to overcome"), P(v("possumus", "possum", "we can"), ".")],
          translation: "We can overcome <b>our faults</b>.",
          options: jobs(["acc", "nom", "gen", "dat"]), answer: "acc",
          whyNot: {
            nom: "<i>Possumus</i> ends in <b>-mus</b>: “we” are the subject. <i>Vitia</i> is neuter, so its <b>-a</b> fits the subject or the object.",
            gen: "“Of the faults” would be <i>vitiōrum</i>.",
            dat: "“To the faults” would be <i>vitiīs</i>. Nobody gives anything."
          },
          clues: [
            { say: "<i>Possumus</i> means “we can”. The subject is “we”.", eliminates: "nom" },
            { say: "Overcoming is not giving.", eliminates: "dat" }
          ],
          why: "What can we overcome? <b>Vitia</b>, our faults: the direct object of <i>superāre</i>. A neuter plural ends in <b>-a</b> as subject or object." },
        { id: "c6-fin-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [O(), P(n("discipule", "voc", "discipulus"), ","), v("eris", "sum", "you (sg.) will be"), T(P(PR(n("magister", "pred", "magister"), "you (sg.)", "will be"), "."))],
          translation: "O student, you (sg.) will be <b>a teacher</b>.",
          options: jobs(["pred", "voc", "nom", "acc"]), answer: "pred",
          whyNot: {
            voc: "<i>Ō discipule</i> is the one being called.",
            nom: "The subject is in <i>eris</i>: “you (sg.)”.",
            acc: "<i>Eris</i> takes no direct object."
          },
          clues: [
            { say: "<i>Eris</i> is a form of <i>sum</i>, and <i>sum</i> takes no direct object.", eliminates: "acc" },
            { say: "<i>Ō discipule</i> already calls the student. Who else would be called?", eliminates: "voc" }
          ],
          why: "The student = a teacher: <b>magister</b> is the predicate nominative." },
        { id: "c6-fin-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Puer", "nom", "puer"), SINE(), T(n("librō", "abl", "liber", { tag: "after sine" })), NON(), P(v("erit", "sum", "will be"), ".")],
          translation: "The boy will not be without <b>a book</b>.",
          options: jobs(["abl", "dat", "nom", "acc"]), answer: "abl",
          whyNot: {
            dat: "<b>-ō</b> can be dative, but <i>sine</i>, “without”, takes the ablative.",
            nom: "The subject is <i>Puer</i>. <i>Erit</i> has one subject.",
            acc: "A book as direct object would be <i>librum</i>. <i>Erit</i> takes none."
          },
          clues: [
            { say: "Look at the little word in front: <i>sine</i>, “without”.", eliminates: "dat" },
            { say: "<i>Puer</i> is the subject of <i>erit</i>.", eliminates: "nom" }
          ],
          why: "<i>Sine</i> takes the ablative: <b>librō</b>, from <i>liber</i>, “book”. Not <i>līber</i>!" },
        { id: "c6-fin-9", type: "choice", shuffle: true, prompt: FORM_PROMPT,
          words: [n("Librōs", "acc", "liber"), INF("vidēre", "videō", "to see"), P(VT("poterunt", "possum", "be able", "future"), ".")],
          translation: "<b>They will be able</b> to see the books.",
          options: cells([["fut.3p", "they will be able"], ["impf.3p", "they were able"], ["fut.3s", "he / she / it will be able"], ["pres.3p", "they can"]]), answer: "fut.3p",
          whyNot: {
            "impf.3p": "The imperfect would be <i>poterant</i>.",
            "fut.3s": "“He / she / it” would be <i>poterit</i>.",
            "pres.3p": "“They can” would be <i>possunt</i>."
          },
          clues: [
            { say: "Cover <b>pot-</b>: <i>erunt</i> is left, with a <b>u</b>.", eliminates: "impf.3p" },
            { say: "<b>-nt</b> is “they”.", eliminates: "fut.3s" }
          ],
          why: "<b>poterunt</b>: <i>pot-</i> + <i>erunt</i>." },
        { id: "c6-fin-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Poēta", "nom", "poēta")), A(n("Graecus", "nom", "Graecus"), "poēta"), v("erat", "sum", "was"), PR(n("amīcus", "pred", "amīcus"), "poēta", "was"), P(A(n("noster", "pred", "noster"), "amīcus"), ".")],
          translation: "<b>The Greek poet</b> was our friend.",
          options: jobs(["nom", "pred", "voc", "gen"]), answer: "nom",
          whyNot: {
            pred: "<i>Amīcus noster</i> says what the poet was. That is the predicate nominative.",
            voc: "No <i>Ō</i> and no comma: nobody is being talked to.",
            gen: "“Of the poet” would be <i>poētae</i>."
          },
          clues: [
            { say: "No <i>Ō</i> and no comma, so nobody is being called.", eliminates: "voc" },
            { say: "“Of the poet” would end in <b>-ae</b>.", eliminates: "gen" }
          ],
          why: "<b>Poēta</b> is the subject. <i>Erat</i> links it to <i>amīcus noster</i>, what he was." }
      ]
    }
  ];

  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["6"] = {
    chapter: 6,
    grade: 6,
    title: "<i>Sum</i> and <i>possum</i>",
    bookTitle: "Sum and Possum; Complementary Infinitive",
    jobs: JOBS,
    method: [
      { title: "Find the verb", text: "Cover pos- or pot- and read the rest as sum: an a after er- is the imperfect, ō, i or u the future." },
      { title: "Find its partner", text: "possum and dēbeō need an infinitive: servāre, monēre, esse. The infinitive names no person." },
      { title: "Ask the questions", text: "Who is it about? The subject is what? (nominative too, with sum) Whose? Who receives? What gets the action?" }
    ],
    /* the Notebook's word list: every word of the Latin sentences with its full dictionary entry */
    wordList: {
      intro: "Every Latin word of the sentences and questions of the case files, with its full dictionary entry. For a noun: the word, its genitive, its gender (m. = masculine, f. = feminine, n. = neuter) and its meaning. For a describing word: its three forms. For a verb: its principal parts.",
      groups: [
        { title: "Verbs (principal parts; <i>possum</i> and <i>tolerō</i> are new)", items: [
          { la: "cōnservō, cōnservāre, cōnservāvī, cōnservātum", en: "to preserve, to conserve, to maintain" },
          { la: "dēbeō, dēbēre, dēbuī, dēbitum", en: "to owe; ought, must, should (with an infinitive)" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer (a short a in <i>dare</i>, <i>dabam</i>, <i>dabō</i>)" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power (<i>pos-</i> before s, <i>pot-</i> before a vowel)" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist (<i>eram</i>, “I was”; <i>erō</i>, “I will be”)" },
          { la: "superō, superāre, superāvī, superātum", en: "to be above, to surpass; to overcome, to conquer" },
          { la: "tolerō, tolerāre, tolerāvī, tolerātum", en: "to bear, to endure" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "mora, morae", note: "f.", en: "delay" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "patria, patriae", note: "f.", en: "fatherland, native land, (one’s) country" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rosa, rosae", note: "f.", en: "rose" }
        ] },
        { title: "Nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student (<i>discipula</i>, a girl student, is first declension)" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher (<i>magistra</i>, a woman teacher, is first declension)" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "vitium, vitiī", note: "n.", en: "fault, crime, vice" }
        ] },
        { title: "Describing words (adjectives)", items: [
          { la: "Graecus, Graeca, Graecum", en: "Greek" },
          { la: "līber, lībera, līberum", en: "free (keeps its e)" },
          { la: "meus, mea, meum", en: "my" },
          { la: "noster, nostra, nostrum", en: "our, ours (drops its e)" },
          { la: "salvus, salva, salvum", en: "safe, sound" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" }
        ] },
        { title: "Other words", items: [
          { la: "crās", en: "tomorrow" },
          { la: "ibi", en: "there" },
          { la: "in", note: "preposition (takes the ablative)", en: "in, on" },
          { la: "nōn", en: "not" },
          { la: "nunc", en: "now, at present" },
          { la: "Ō", en: "O! (calling out to someone)" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" },
          { la: "tum", en: "then, at that time" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
