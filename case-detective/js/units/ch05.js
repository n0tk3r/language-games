/*!
 * Case Detective: the case files of Wheelock's chapter 5 (6th grade, Latin IA), unit "5".
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["5"] and has no other effect. The game loads it when a
 * player's casebook opens chapter 5 (js/courses.js lists it: { chapter: 5, grade: 6, src: "js/units/ch05.js" }).
 *
 * Strings named say / right / wrong / why / prompt / translation / hook / en (of the
 * word list) / title (of the unit and of a word-list group), and the texts in whyNot, may contain the inline
 * tags <b>, <i> and <u> only. Everything else is plain text: file titles and blurbs, the method, recap items,
 * option labels and subs, choices, a word's g and tag, a word-list note.
 *
 * Shape: the unit shape of js/units/ch03.js. Everything not listed there is as in CD_DATA (js/data.js):
 *
 * CD_UNITS["5"] = {
 *   chapter: 5, grade: 6, title, bookTitle,
 *   method:   [{ title, text }] x3,
 *   (no charts: the Notebook's charts of chapter 5, the imperfect and the future of laudō and moneō and the
 *   describing words līber and pulcher, are drawn by the game; two briefing lines and one of c5-er point there,
 *   (2.8) each naming the chart it speaks of, chart: its id in js/charts-cd.js)
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c5-tense  1  the tense signs: present (no sign), imperfect (-bā-), future (-bi-, -bō, -bunt), with a
 *                  training case on -bi- against -bā-
 *     c5-who    2  who and when: the person endings in the three tenses, the form from English, the English
 *                  of a form, with a training case on -bunt against -bant
 *     c5-er     3  the describing words in -er (līber keeps the e; pulcher and noster drop it), agreement with
 *                  nouns of the first and second declensions
 *     c5-final  4  all three in sentences, with the jobs of chapters 2 to 4
 *   ]
 * }
 * The "Every noun" file (c5-nouns) and the "Every verb" file (c5-verbs) are made by the game, after these.
 *
 * Words: chapters 1 to 5 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter, and every word-list entry is its full dictionary entry. Verbs: the present, imperfect and future
 * of the verbs of chapters 1 to 5 (the first and second conjugations), and est, sunt of sum (chapter 4).
 * Not used: (re)maneō, herī and -ne (none is needed in these files).
 *
 * Option keys. A Latin card's key is its form (latin: true). A card that names a tense has the key of the
 * tense: pres, impf, fut. A card that names a person, number and tense, or gives the English of one form,
 * has the key of that cell: "fut.3p" is the future, 3rd person plural (the cell keys of js/verbdrill.js).
 * These keys are neither cases nor jobs: the cards take no case color.
 *
 * A verb that is itself the question (VT below) has as its meaning g the dictionary meaning only (“praise”),
 * so a tap on it never tells the tense or the person; its tag, shown after the answer, names the tense.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js. Tags: "describes X", "after in", "after sine",
 * and the tense of a verb that is the question.
 * (2.13.1) The alibis (whyNot) and case notes (why) teach the step and the rule, not the answer alone.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* the meaning of each noun, pronoun and describing word: shown when a word is tapped, so it never tells the case */
  var LEX = {
    "ager": "field, farm", "agricola": "farmer", "amīcus": "friend", "caelum": "sky, heaven", "dōnum": "gift",
    "fāma": "fame, reputation", "fēmina": "woman", "fīlia": "daughter", "fīlius": "son", "fortūna": "fortune, luck",
    "glōria": "glory, fame", "magister": "teacher", "nauta": "sailor", "patria": "country, fatherland",
    "pecūnia": "money", "perīculum": "danger", "poēta": "poet", "populus": "people, nation", "puella": "girl",
    "puer": "boy", "rosa": "rose", "verbum": "word",
    "mē": "me", "tē": "you",
    "līber": "free", "meus": "my", "multus": "much, many", "noster": "our", "pulcher": "beautiful, handsome",
    "tuus": "your"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun, pronoun or describing word */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** the verb that is the question: its dictionary meaning only, and its tense as the tag after the answer */
  function VT(form, lemma, meaning, tense) { return { w: form, r: "verb", lemma: lemma, g: meaning, t: true, tag: tense }; }
  /** a word without a case of its own to find (an adverb, a preposition, "not") */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }
  /** the little word that calls out to someone */
  function O() { return { w: "Ō", r: null, lemma: "Ō", g: "O! (calling out to someone)" }; }
  function IN(capital) { return { w: capital ? "In" : "in", r: null, lemma: "in", g: "in, on" }; }
  function SINE() { return { w: "sine", r: null, lemma: "sine", g: "without" }; }
  function CRAS(capital) { return x(capital ? "Crās" : "crās", "crās", "tomorrow"); }
  function TUM(capital) { return x(capital ? "Tum" : "tum", "tum", "then, at that time"); }
  function NON() { return x("nōn", "nōn", "not"); }
  function ME() { return n("mē", "acc", "mē"); }

  /* ---------------------------------------------------------------- options */
  var CASE_NAME = { nom: "Nominative", gen: "Genitive", dat: "Dative", acc: "Accusative", abl: "Ablative", voc: "Vocative" };
  /* the jobs under the names the class uses; the case is the second line (as js/units/ch03.js) */
  var JOB_NAME = { nom: "Subject", gen: "Possession", dat: "Indirect object", acc: "Direct object", abl: "By, with, from", voc: "Direct address" };
  function jobs(keys) { return keys.map(function (k) { return { k: k, label: JOB_NAME[k], sub: CASE_NAME[k] }; }); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /** a Latin card with a second line (the meaning of a describing word) */
  function formSub(f, sub) { return { k: f, label: f, sub: sub, latin: true }; }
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
  /* the three -ae suspects of chapter 2 (data.js), here with masculine and feminine nouns of the first declension */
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

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c5-tense", n: 1, title: "The Tense Signs",
      blurb: "Present, imperfect or future? Find the sign: -bā- or -bi-.",
      briefing: [
        { mood: "wave",
          say: "New chapter, new kind of clue, detective! Up to now every verb was in the <b>present</b>: what happens now. Chapter 5 adds two more <b>tenses</b>, or times: the <b>imperfect</b> and the <b>future</b>." },
        { mood: "point", show: "recap",
          say: "Each new tense has its own <b>sign</b>, between the stem and the ending. Take <i>laudābit</i>: is it the present, the imperfect or the future? Three suspects!" },
        { mood: "point",
          say: "<b>-bā-</b> is the imperfect: <i>laudābat</i>, “he / she / it was praising” or “used to praise”. <b>-bi-</b> is the future: <i>laudābit</i>, “he / she / it will praise”. The present has no sign at all: <i>laudat</i>." },
        { mood: "think",
          say: "Two future forms hide their i. “I will praise” is <i>laudābō</i>, with <b>-bō</b>, and “they will praise” is <i>laudābunt</i>, with <b>-bunt</b>. <i>Moneō</i> works the same way: <i>monēbat</i>, <i>monēbit</i>." },
        { mood: "search", point: "notebook", chart: "c05-imperfect",
          say: "Both new charts, <i>laudō</i> and <i>moneō</i> side by side, are in your <b>Notebook</b>. First, watch my method on a training case." }
      ],
      recap: {
        kind: "suspects",
        items: [
          { k: "pres", label: "Present", meaning: "praises, is praising, does praise", text: "No sign: laudat" },
          { k: "impf", label: "Imperfect", meaning: "was praising, used to praise", text: "-bā-: laudābat" },
          { k: "fut", label: "Future", meaning: "will praise", text: "-bi-: laudābit (and -bō, -bunt)" }
        ]
      },
      training: {
        id: "c5-tense-training",
        title: "Training case: -bi- or -bā-?",
        words: [
          CRAS(true),
          n("poēta", "nom", "poēta"),
          n("puellās", "acc", "puella"),
          P(VT("laudābit", "laudō", "praise", "future"), ".")
        ],
        translation: "Tomorrow the poet <b>will praise</b> the girls.",
        suspects: tenses({ pres: "praises, is praising", impf: "was praising, used to praise", fut: "will praise" }),
        steps: [
          { id: "meet", kind: "say", mood: "point",
            say: "Our mystery word is the verb <b>laudābit</b>. Is it the <b>present</b>, the <b>imperfect</b> or the <b>future</b>? Let’s look for its sign." },
          { id: "sign", kind: "pick", mood: "think", eliminates: "pres",
            say: "Cover the stem <i>laudā-</i> at the front and the ending <b>-t</b> at the back. Is anything left between them?",
            choices: [{ label: "Yes: b and i", correct: true }, { label: "No, nothing" }],
            right: "Right: <i>laudā</i>, then <b>bi</b>, then <b>t</b>. The present has no sign at all: <i>laudat</i>. One suspect ruled out!",
            wrong: "Look again: after <i>laudā</i> come the letters <b>bi</b>, then <b>t</b>. The present would be plain <i>laudat</i>." },
          { id: "vowel", kind: "pick", mood: "think", eliminates: "impf",
            say: "Now the sign itself. The imperfect’s sign is <b>-bā-</b>, with an a. The future’s is <b>-bi-</b>, with an i. Which one is in <i>laudābit</i>?",
            choices: [{ label: "-bi-, with an i", correct: true }, { label: "-bā-, with an a" }],
            right: "Yes, <b>-bi-</b>. The imperfect would be <i>laudābat</i>, with an a. Another suspect ruled out!",
            wrong: "Look at the letter after the b: it is an <b>i</b>. <i>Laudābat</i>, with an a, would be the imperfect." },
          { id: "when", kind: "tap", mood: "search", target: 0, reveal: [0],
            say: "A good detective checks the rest of the story too. Tap the word that tells <b>when</b>.",
            right: "<b>Crās</b>, “tomorrow”. That fits a verb in the future.",
            wrong: "That word does not tell when. Try the first word of the sentence." },
          { id: "verdict", kind: "answer", mood: "proud", answer: "fut", reveal: [3],
            say: "Only one suspect is left. Which tense is <b>laudābit</b>?",
            right: "Case closed! <b>laudābit</b> is the future: tomorrow the poet <b>will praise</b> the girls.",
            wrong: "That suspect has been ruled out. Pick the one still standing." }
        ],
        outro: { mood: "proud", say: "That is my method for verbs: cover the stem and the ending, and look at what is left. Nothing: present. <b>-bā-</b>: imperfect. <b>-bi-</b>, <b>-bō</b> or <b>-bunt</b>: future. Then check the story for a word like <i>crās</i>. Now you try!" }
      },
      questions: [
        { id: "c5-tense-1", type: "choice", shuffle: false,
          prompt: "Which tense is <i>laudābat</i>?",
          options: tenses({ pres: "praises, is praising", impf: "was praising, used to praise", fut: "will praise" }), answer: "impf",
          whyNot: {
            pres: "The present has no sign: <i>laudat</i>. <i>Laudābat</i> has <b>-bā-</b> between the stem and the ending.",
            fut: "The future’s sign is <b>-bi-</b>: <i>laudābit</i>, “he / she / it will praise”. Here the letter after the b is an a."
          },
          clues: [
            { say: "Look between the stem <i>laudā-</i> and the ending <b>-t</b>. The present has nothing there.", eliminates: "pres" },
            { say: "The letter after the b is an <b>a</b>. Which tense has <b>-bā-</b>?" }
          ],
          why: "Look between stem and ending: <i>laudā</i> + <b>-bā-</b> + <b>-t</b>. <b>-bā-</b> is the imperfect’s sign: <b>laudābat</b>, “he / she / it was praising” or “used to praise”." },
        { id: "c5-tense-2", type: "choice", shuffle: false,
          prompt: "Which tense is <i>monēbit</i>?",
          options: tenses({ pres: "warns, is warning", impf: "was warning, used to warn", fut: "will warn" }), answer: "fut",
          whyNot: {
            pres: "The present has no sign: <i>monet</i>. <i>Monēbit</i> has <b>-bi-</b> after the stem <i>monē-</i>.",
            impf: "The imperfect would be <i>monēbat</i>, with <b>-bā-</b>. Here the letter after the b is an <b>i</b>."
          },
          clues: [
            { say: "Look between the stem <i>monē-</i> and the ending <b>-t</b>. Something is there, so it is not the present.", eliminates: "pres" },
            { say: "Is the letter after the b an a or an i? <b>-bi-</b> is the sign of one tense only." }
          ],
          why: "Look after the stem <i>monē-</i>: <b>-bi-</b>, then <b>-t</b>. <b>-bi-</b> is the future’s sign: <b>monēbit</b>, “he / she / it will warn”. The long ē is the stem’s." },
        { id: "c5-tense-3", type: "choice", shuffle: true,
          prompt: "Put <i>vocat</i> into the <b>future</b>. Keep the person: “he / she / it”.",
          options: forms(["vocābit", "vocābat", "vocābunt", "vocābis"]), answer: "vocābit",
          whyNot: {
            "vocābat": "<i>Vocābat</i> has <b>-bā-</b>: the imperfect, “he / she / it was calling”. The future needs the sign <b>-bi-</b>.",
            "vocābunt": "<i>Vocābunt</i> is the future, but <b>-nt</b> means “they”. <i>Vocat</i> has one caller: <b>-t</b>.",
            "vocābis": "<i>Vocābis</i> is the future, but <b>-s</b> means “you (sg.)”. Keep the <b>-t</b> of <i>vocat</i>."
          },
          clues: [
            { say: "The future’s sign is <b>-bi-</b>. <b>-bā-</b> belongs to the imperfect.", eliminates: "vocābat" },
            { say: "Keep the person: <i>vocat</i> ends in <b>-t</b>, so the new form ends in <b>-t</b> too.", eliminates: "vocābunt" }
          ],
          why: "Keep the ending, add the sign: <i>vocat</i> keeps its <b>-t</b>, “he / she / it”, and takes the future’s <b>-bi-</b> after the stem <i>vocā-</i>: <b>vocābit</b>, “he / she / it will call”." },
        { id: "c5-tense-4", type: "choice", shuffle: true,
          prompt: "Put <i>vident</i> into the <b>imperfect</b>. Keep the person: “they”.",
          options: forms(["vidēbant", "vidēbunt", "vidēbat", "vidēbātis"]), answer: "vidēbant",
          whyNot: {
            "vidēbunt": "<i>Vidēbunt</i> is the future, “they will see”: its <b>-bu-</b> is the future’s <b>-bi-</b> in disguise. The imperfect’s sign has an <b>a</b>.",
            "vidēbat": "<i>Vidēbat</i> is the imperfect, but <b>-t</b> means one person. <i>Vident</i> has <b>-nt</b>: “they”.",
            "vidēbātis": "<i>Vidēbātis</i> is the imperfect, but <b>-tis</b> means “you (pl.)”. Keep the <b>-nt</b> of <i>vident</i>."
          },
          clues: [
            { say: "The imperfect’s sign has an <b>a</b>. <b>-bunt</b>, with a u, belongs to the future.", eliminates: "vidēbunt" },
            { say: "Keep the person: <i>vident</i> ends in <b>-nt</b>, “they”.", eliminates: "vidēbat" }
          ],
          why: "Keep the ending, add the sign: <i>vident</i> keeps its <b>-nt</b>, “they”, and takes the imperfect’s <b>-bā-</b> after <i>vidē-</i>: <b>vidēbant</b>, “they were seeing” or “used to see”." },
        { id: "c5-tense-5", type: "choice", shuffle: true,
          prompt: "What does <i>servābunt</i> mean?",
          options: meanings([["fut.3p", "they will save"], ["impf.3p", "they were saving"], ["pres.3p", "they save"], ["fut.3s", "he / she / it will save"]]), answer: "fut.3p",
          whyNot: {
            "impf.3p": "“They were saving” would be <i>servābant</i>, with an a. <b>-bunt</b> belongs to the future.",
            "pres.3p": "“They save” would be <i>servant</i>, with no sign. <i>Servābunt</i> has a b after the stem <i>servā-</i>: a tense sign.",
            "fut.3s": "“He / she / it will save” would be <i>servābit</i>, with <b>-t</b>. <b>-nt</b> means “they”."
          },
          clues: [
            { say: "There is a <b>b</b> after the stem <i>servā-</i>, so this is not the present.", eliminates: "pres.3p" },
            { say: "The ending is <b>-nt</b>: more than one person does it.", eliminates: "fut.3s" }
          ],
          why: "Read the sign and the ending: <b>-bunt</b>. Before <b>-nt</b>, “they”, the future’s <b>-bi-</b> turns its i into a u. So <b>servābunt</b> is “they will save”." },
        { id: "c5-tense-6", type: "choice", shuffle: true, gap: true,
          prompt: "“Tomorrow the farmer <u>will give</u> roses to the girl.” Which form fills the gap?",
          words: [CRAS(true), n("agricola", "nom", "agricola"), n("puellae", "dat", "puella"), n("rosās", "acc", "rosa"), T(P(v("dabit", "dō", "will give"), "."))],
          translation: "Tomorrow the farmer <b>will give</b> roses to the girl.",
          options: forms(["dabit", "dabat", "dat", "dabunt"]), answer: "dabit",
          whyNot: {
            "dabat": "<i>Dabat</i> is the imperfect, “he / she / it was giving”. <i>Crās</i>, “tomorrow”, needs the future.",
            "dat": "<i>Dat</i> is the present, “he / she / it gives”, with no sign. Tomorrow has not come yet.",
            "dabunt": "<i>Dabunt</i> is the future, but <b>-nt</b> means “they”. One farmer gives: <b>-t</b>."
          },
          clues: [
            { say: "<i>Crās</i> means “tomorrow”. Pick a verb with the future’s sign, <b>-bi-</b>.", eliminates: "dabat" },
            { say: "One farmer does the giving, so the verb ends in <b>-t</b>.", eliminates: "dabunt" }
          ],
          why: "Ask when and who: <i>crās</i>, “tomorrow”, needs the future’s <b>-bi-</b>, and one farmer needs <b>-t</b>. So <b>dabit</b>, “he / she / it will give”. <i>Dō</i> has a short a: <i>dabam</i>, <i>dabō</i>." },
        { id: "c5-tense-7", type: "choice", shuffle: false, prompt: TENSE_PROMPT,
          words: [TUM(true), n("puerī", "nom", "puer"), IN(), n("agrīs", "abl", "ager", { tag: "after in" }), P(VT("errābant", "errō", "wander", "imperfect"), ".")],
          translation: "At that time the boys <b>were wandering</b> in the fields.",
          options: tenses({ pres: "wander, are wandering", impf: "were wandering, used to wander", fut: "will wander" }), answer: "impf",
          whyNot: {
            pres: "The present would be <i>errant</i>, with nothing between the stem and <b>-nt</b>. Here a b comes after <i>errā-</i>.",
            fut: "The future would be <i>errābunt</i>, with <b>-bunt</b>. Here it is <b>-bant</b>."
          },
          clues: [
            { say: "Look between the stem <i>errā-</i> and <b>-nt</b>: there is a b, so it is not the present.", eliminates: "pres" },
            { say: "<i>Tum</i> means “then, at that time”. Is the letter after the b an a or a u?" }
          ],
          why: "Look at the letter after the b: an <b>a</b>, so the sign is <b>-bā-</b>, the imperfect: <b>errābant</b>. The boys <b>were wandering</b>, or used to wander." },
        { id: "c5-tense-8", type: "choice", shuffle: true,
          prompt: "Which form means “we <b>used to</b> dine”?",
          options: forms(["cēnābāmus", "cēnābimus", "cēnāmus", "cēnābant"]), answer: "cēnābāmus",
          whyNot: {
            "cēnābimus": "<i>Cēnābimus</i> has <b>-bi-</b>: “we will dine”, the future. “Used to” is the imperfect, with <b>-bā-</b>.",
            "cēnāmus": "<i>Cēnāmus</i> is the present, “we dine”, with no sign. “Used to” needs the imperfect’s sign, <b>-bā-</b>.",
            "cēnābant": "<i>Cēnābant</i> is the imperfect, but <b>-nt</b> means “they”. “We” is <b>-mus</b>."
          },
          clues: [
            { say: "“Used to” is the imperfect, and its sign is <b>-bā-</b>. <b>-bi-</b> belongs to the future.", eliminates: "cēnābimus" },
            { say: "“We” ends in <b>-mus</b>.", eliminates: "cēnābant" }
          ],
          why: "Build it in two steps: “used to” is the imperfect, with the sign <b>-bā-</b>, and “we” is <b>-mus</b>. Together: <b>cēnābāmus</b>, “we used to dine” or “we were dining”." },
        { id: "c5-tense-9", type: "choice", shuffle: false,
          prompt: "Which tense is <i>terrēbō</i>?",
          options: tenses({ pres: "frighten, am frightening", impf: "was frightening, used to frighten", fut: "will frighten" }), answer: "fut",
          whyNot: {
            pres: "The present of “I” is <i>terreō</i>, with no sign. <i>Terrēbō</i> has a b after the stem <i>terrē-</i>.",
            impf: "The imperfect of “I” is <i>terrēbam</i>, with <b>-bam</b>. <b>-bō</b> belongs to the future."
          },
          clues: [
            { say: "There is a b after the stem <i>terrē-</i>. The present has no sign.", eliminates: "pres" },
            { say: "“I” in the imperfect ends in <b>-bam</b>. What ends in <b>-bō</b>?" }
          ],
          why: "Read the end: <b>-bō</b>. Before the <b>-ō</b> of “I”, the future’s <b>-bi-</b> loses its i. So <b>terrēbō</b> is the future, “I will frighten”." },
        { id: "c5-tense-10", type: "choice", shuffle: false, prompt: TENSE_PROMPT,
          words: [n("Amīcī", "nom", "amīcus"), n("meī", "nom", "meus", { tag: "describes amīcī" }), n("glōriam", "acc", "glōria"), n("patriae", "gen", "patria"), P(VT("cōnservābunt", "cōnservō", "preserve", "future"), ".")],
          translation: "My friends <b>will preserve</b> the country’s glory.",
          options: tenses({ pres: "preserve, are preserving", impf: "were preserving, used to preserve", fut: "will preserve" }), answer: "fut",
          whyNot: {
            pres: "The present would be <i>cōnservant</i>, with no sign before <b>-nt</b>. Here a b follows the stem.",
            impf: "The imperfect would be <i>cōnservābant</i>, with <b>-bant</b>. Here the letter after the b is a u."
          },
          clues: [
            { say: "There is a b after the stem <i>cōnservā-</i>, so it is not the present.", eliminates: "pres" },
            { say: "<b>-bant</b> or <b>-bunt</b>? Look at the letter after the b." }
          ],
          why: "Look at the letter after the b: a <b>u</b>. Before <b>-nt</b> the future’s <b>-bi-</b> turns its i into a u. So <b>cōnservābunt</b> is the future: “they will preserve”." }
      ]
    },

    /* ============================ FILE 2 ============================ */
    {
      id: "c5-who", n: 2, title: "Who and When?",
      blurb: "-bam or -bō? -bant or -bunt? The ending says who, the sign says when.",
      briefing: [
        { mood: "point",
          say: "A Latin verb is a whole sentence in one word. Its sign says <b>when</b>. Its last letters say <b>who</b>: <b>-ō</b> or <b>-m</b> is “I”, <b>-s</b> is “you (sg.)”, <b>-t</b> is “he / she / it”." },
        { mood: "point",
          say: "In the plural, <b>-mus</b> is “we”, <b>-tis</b> is “you (pl.)” and <b>-nt</b> is “they”. They are the endings you know from the present: <i>laudant</i>, <i>laudābant</i>, <i>laudābunt</i>." },
        { mood: "think", show: "recap",
          say: "Two pairs love to swap. “I” is <b>-bam</b> in the imperfect but <b>-bō</b> in the future. “They” is <b>-bant</b> in the imperfect but <b>-bunt</b> in the future. Take <i>monēbunt</i>: who, and when?" },
        { mood: "search", point: "notebook", chart: "c05-imperfect",
          say: "The charts in your <b>Notebook</b> show all six persons in both new tenses. First, a training case." }
      ],
      recap: {
        kind: "suspects",
        items: [
          { k: "impf.3p", label: "3rd plural, imperfect", meaning: "they were warning", text: "-bant: the sign with an a, then -nt" },
          { k: "fut.3p", label: "3rd plural, future", meaning: "they will warn", text: "-bunt: the future’s i turns into u" },
          { k: "fut.3s", label: "3rd singular, future", meaning: "he / she / it will warn", text: "-bit: the future’s sign, then -t" }
        ]
      },
      training: {
        id: "c5-who-training",
        title: "Training case: -bunt or -bant?",
        words: [
          n("Magistrī", "nom", "magister"),
          n("puerōs", "acc", "puer"),
          P(VT("monēbunt", "moneō", "warn", "future"), ".")
        ],
        translation: "The teachers <b>will warn</b> the boys.",
        suspects: cells([["impf.3p", "they were warning"], ["fut.3p", "they will warn"], ["fut.3s", "he / she / it will warn"]]),
        steps: [
          { id: "meet", kind: "say", mood: "point",
            say: "Our mystery word is <b>monēbunt</b>. Three suspects: “they were warning”, “they will warn” or “he / she / it will warn”. First, <b>who</b>?" },
          { id: "who", kind: "pick", mood: "think", eliminates: "fut.3s",
            say: "Look at the very last letters of <i>monēbunt</i>. Which person ending is it?",
            choices: [{ label: "-nt: they", correct: true }, { label: "-t: he / she / it" }],
            right: "Right: <b>-nt</b> is “they”. One suspect ruled out!",
            wrong: "Look again: the last letters are <b>-nt</b>, “they”. A lone <b>-t</b> would be <i>monēbit</i>." },
          { id: "subject", kind: "tap", mood: "search", target: 0, reveal: [0],
            say: "“They” needs a subject of more than one. Tap it.",
            right: "<b>Magistrī</b>, the teachers: more than one, so “they”.",
            wrong: "Look for a word ending in <b>-ī</b> that can do the warning." },
          { id: "when", kind: "pick", mood: "think", eliminates: "impf.3p",
            say: "Now <b>when</b>. Look at the letter between the b and the <b>-nt</b>. Is it an a or a u?",
            choices: [{ label: "A u: -bunt", correct: true }, { label: "An a: -bant" }],
            right: "Yes, <b>-bunt</b>. The imperfect would be <i>monēbant</i>, with an a. Another suspect ruled out!",
            wrong: "Look at the letter after the b: it is a <b>u</b>. <i>Monēbant</i>, with an a, would be the imperfect." },
          { id: "verdict", kind: "answer", mood: "proud", answer: "fut.3p", reveal: [2],
            say: "Only one suspect is left. What is <b>monēbunt</b>?",
            right: "Case closed! <b>monēbunt</b> is 3rd person plural, future: the teachers <b>will warn</b> the boys.",
            wrong: "That suspect has been ruled out. Pick the one still standing." }
        ],
        outro: { mood: "proud", say: "That is my method: the last letters tell <b>who</b>, and the sign in front of them tells <b>when</b>. <b>-bant</b> is “they were”, <b>-bunt</b> is “they will”. Now you try!" }
      },
      questions: [
        { id: "c5-who-1", type: "choice", shuffle: true,
          prompt: "Which form means “you (pl.) will help”?",
          options: forms(["iuvābitis", "iuvābātis", "iuvātis", "iuvābimus"]), answer: "iuvābitis",
          whyNot: {
            "iuvābātis": "<i>Iuvābātis</i> has <b>-bā-</b>: “you (pl.) were helping”, the imperfect. “Will help” needs the future’s <b>-bi-</b>.",
            "iuvātis": "<i>Iuvātis</i> is the present, “you (pl.) help”, with no sign. “Will help” needs the future’s <b>-bi-</b>.",
            "iuvābimus": "<i>Iuvābimus</i> is the future, but <b>-mus</b> means “we”. “You (pl.)” is <b>-tis</b>."
          },
          clues: [
            { say: "“Will help” is the future: look for <b>-bi-</b>.", eliminates: "iuvābātis" },
            { say: "“You (pl.)” ends in <b>-tis</b>.", eliminates: "iuvābimus" }
          ],
          why: "Build it from the English: “will” asks for the future’s <b>-bi-</b>, and “you (pl.)” for <b>-tis</b>. Stem, sign, ending: <b>iuvābitis</b>." },
        { id: "c5-who-2", type: "choice", shuffle: true,
          prompt: "Which form means “I was dining”?",
          options: forms(["cēnābam", "cēnābō", "cēnō", "cēnābat"]), answer: "cēnābam",
          whyNot: {
            "cēnābō": "<i>Cēnābō</i> ends in <b>-bō</b>: “I will dine”, the future. Here the imperfect’s “I” ends in <b>-bam</b>.",
            "cēnō": "<i>Cēnō</i> is the present, “I dine”, with no sign. “Was dining” is the imperfect, with its sign <b>-bā-</b>.",
            "cēnābat": "<i>Cēnābat</i> is the imperfect, but <b>-t</b> means “he / she / it”. In the imperfect, “I” ends in <b>-m</b>."
          },
          clues: [
            { say: "In the imperfect, “I” ends in <b>-bam</b>. <b>-bō</b> is the future’s “I”.", eliminates: "cēnābō" },
            { say: "“I” is <b>-m</b> or <b>-ō</b>, never <b>-t</b>.", eliminates: "cēnābat" }
          ],
          why: "“Was dining” is the imperfect, with the sign <b>-bā-</b>. There “I” ends in <b>-m</b>, not <b>-ō</b>: <b>cēnābam</b>, “I was dining” or “I used to dine”." },
        { id: "c5-who-3", type: "choice", shuffle: true,
          prompt: "What does <i>vidēbimus</i> mean?",
          options: meanings([["fut.1p", "we will see"], ["impf.1p", "we were seeing"], ["fut.2p", "you (pl.) will see"], ["pres.1p", "we see"]]), answer: "fut.1p",
          whyNot: {
            "impf.1p": "“We were seeing” would be <i>vidēbāmus</i>, with <b>-bā-</b>. <i>Vidēbimus</i> has <b>-bi-</b>: the future.",
            "fut.2p": "“You (pl.) will see” would be <i>vidēbitis</i>, with <b>-tis</b>. <i>Vidēbimus</i> ends in <b>-mus</b>: “we”.",
            "pres.1p": "“We see” would be <i>vidēmus</i>, with no sign. <i>Vidēbimus</i> has the sign <b>-bi-</b> after the stem."
          },
          clues: [
            { say: "The sign is <b>-bi-</b>, so this is the future.", eliminates: "impf.1p" },
            { say: "<b>-mus</b> is “we”.", eliminates: "fut.2p" }
          ],
          why: "Read the sign, then the ending: <b>-bi-</b> is the future, and <b>-mus</b> is “we”. So <b>vidēbimus</b> is “we will see”." },
        { id: "c5-who-4", type: "choice", shuffle: true,
          prompt: "What does <i>dabās</i> mean?",
          options: meanings([["impf.2s", "you (sg.) were giving"], ["fut.2s", "you (sg.) will give"], ["impf.3s", "he / she / it was giving"], ["impf.2p", "you (pl.) were giving"]]), answer: "impf.2s",
          whyNot: {
            "fut.2s": "“You (sg.) will give” would be <i>dabis</i>, with the future’s <b>-bi-</b>. <i>Dabās</i> has <b>-bā-</b>: the imperfect.",
            "impf.3s": "“He / she / it was giving” would be <i>dabat</i>, with <b>-t</b>. <i>Dabās</i> ends in a lone <b>-s</b>: “you (sg.)”.",
            "impf.2p": "“You (pl.) were giving” would be <i>dabātis</i>, with <b>-tis</b>. A lone <b>-s</b> is one person."
          },
          clues: [
            { say: "The sign is <b>-bā-</b>: the imperfect, not the future.", eliminates: "fut.2s" },
            { say: "A lone <b>-s</b> is “you (sg.)”: one person.", eliminates: "impf.2p" }
          ],
          why: "Read the sign, then the ending: <b>-bā-</b> is the imperfect, a lone <b>-s</b> is “you (sg.)”. So <b>dabās</b> is “you (sg.) were giving”. <i>Dabās</i> has a short a in <i>da-</i>, like <i>dabis</i>." },
        { id: "c5-who-5", type: "choice", shuffle: true,
          prompt: "What is <i>superābit</i>?",
          options: cells([["fut.3s", "he / she / it will overcome"], ["impf.3s", "he / she / it was overcoming"], ["fut.3p", "they will overcome"], ["fut.2s", "you (sg.) will overcome"]]), answer: "fut.3s",
          whyNot: {
            "impf.3s": "The imperfect would be <i>superābat</i>, with <b>-bā-</b>. Here the sign is <b>-bi-</b>: the future.",
            "fut.3p": "“They will overcome” would be <i>superābunt</i>, with <b>-nt</b>. A lone <b>-t</b> is one person.",
            "fut.2s": "“You (sg.) will overcome” would be <i>superābis</i>, with <b>-s</b>. <i>Superābit</i> ends in <b>-t</b>."
          },
          clues: [
            { say: "The sign is <b>-bi-</b>: the future.", eliminates: "impf.3s" },
            { say: "The ending is a lone <b>-t</b>: one person, “he / she / it”.", eliminates: "fut.3p" }
          ],
          why: "The sign tells the tense, the ending the person: <b>-bi-</b> is the future, a lone <b>-t</b> is “he / she / it”: 3rd singular, future." },
        { id: "c5-who-6", type: "choice", shuffle: true, gap: true,
          prompt: "“My friends often <u>used to call</u> me.” Which form fills the gap?",
          words: [n("Amīcī", "nom", "amīcus"), n("meī", "nom", "meus", { tag: "describes amīcī" }), ME(), x("saepe", "saepe", "often"), T(P(v("vocābant", "vocō", "used to call"), "."))],
          translation: "My friends often <b>used to call</b> me.",
          options: forms(["vocābant", "vocābunt", "vocābat", "vocābāmus"]), answer: "vocābant",
          whyNot: {
            "vocābunt": "<i>Vocābunt</i> has <b>-bu-</b>: the future, “they will call”. “Used to call” needs the imperfect’s <b>-bā-</b>.",
            "vocābat": "<i>Vocābat</i> has <b>-t</b>: one person. <i>Amīcī</i> is plural: “they”.",
            "vocābāmus": "<i>Vocābāmus</i> is “we used to call”. The friends are “they”: <b>-nt</b>."
          },
          clues: [
            { say: "“Used to call” is the imperfect: its sign has an <b>a</b>, not a <b>u</b>.", eliminates: "vocābunt" },
            { say: "<i>Amīcī</i> is plural, so the verb ends in <b>-nt</b>.", eliminates: "vocābat" }
          ],
          why: "Ask who and when: <i>amīcī</i> is plural, “they”, so <b>-nt</b>. “Used to” is the imperfect, so <b>-bā-</b>: <b>vocābant</b>. It can also mean “they were calling”." },
        { id: "c5-who-7", type: "choice", shuffle: true, gap: true,
          prompt: "“Tomorrow I <u>will save</u> your money.” Which form fills the gap?",
          words: [CRAS(true), n("pecūniam", "acc", "pecūnia"), n("tuam", "acc", "tuus", { tag: "describes pecūniam" }), T(P(v("servābō", "servō", "I will save"), "."))],
          translation: "Tomorrow I <b>will save</b> your money.",
          options: forms(["servābō", "servābam", "servābis", "servābit"]), answer: "servābō",
          whyNot: {
            "servābam": "<i>Servābam</i> ends in <b>-bam</b>: the imperfect, “I was saving”. <i>Crās</i> needs the future.",
            "servābis": "<i>Servābis</i> ends in <b>-s</b>: “you (sg.) will save”. The English says “I”.",
            "servābit": "<i>Servābit</i> ends in <b>-t</b>: “he / she / it will save”. The English says “I”: here the future’s “I” ends in <b>-bō</b>."
          },
          clues: [
            { say: "<i>Crās</i>, “tomorrow”, needs the future. <b>-bam</b> is the imperfect’s “I”.", eliminates: "servābam" },
            { say: "“I” ends in <b>-ō</b> or <b>-m</b>, never <b>-t</b>.", eliminates: "servābit" }
          ],
          why: "Ask who and when: “I”, tomorrow. Here the future’s “I” ends in <b>-bō</b>: before the <b>-ō</b>, the sign <b>-bi-</b> loses its i. So <b>servābō</b>, “I will save”." },
        { id: "c5-who-8", type: "choice", shuffle: true, prompt: FORM_PROMPT,
          words: [O(), P(n("puerī", "voc", "puer"), ","), n("multōs", "acc", "multus", { tag: "describes amīcōs" }), n("amīcōs", "acc", "amīcus"), P(VT("habēbitis", "habeō", "have", "future"), ".")],
          translation: "O boys, <b>you (pl.) will have</b> many friends.",
          options: cells([["fut.2p", "you (pl.) will have"], ["impf.2p", "you (pl.) used to have"], ["fut.1p", "we will have"], ["fut.3p", "they will have"]]), answer: "fut.2p",
          whyNot: {
            "impf.2p": "The imperfect would be <i>habēbātis</i>, with <b>-bā-</b>. Here the sign is <b>-bi-</b>: the future.",
            "fut.1p": "“We will have” would be <i>habēbimus</i>, with <b>-mus</b>. Here the ending is <b>-tis</b>.",
            "fut.3p": "“They will have” would be <i>habēbunt</i>, with <b>-nt</b>. The boys are talked to."
          },
          clues: [
            { say: "The sign is <b>-bi-</b>: the future.", eliminates: "impf.2p" },
            { say: "<b>-tis</b> is “you (pl.)”. Someone is talking to the boys: <i>Ō puerī</i>.", eliminates: "fut.3p" }
          ],
          why: "Read the sign, then the ending: <b>-bi-</b>, the future, and <b>-tis</b>, “you (pl.)”. <i>Ō puerī</i> shows the boys are spoken to: <b>habēbitis</b>." },
        { id: "c5-who-9", type: "choice", shuffle: true,
          prompt: "Make <i>amābat</i> plural. Keep the person and the tense.",
          options: forms(["amābant", "amābunt", "amābāmus", "amant"]), answer: "amābant",
          whyNot: {
            "amābunt": "<i>Amābunt</i> is plural, but future: “they will love”. Keep the imperfect’s sign, with its a.",
            "amābāmus": "<i>Amābāmus</i> is “we used to love”: another person. The plural of “he / she / it” is “they”.",
            "amant": "<i>Amant</i> is plural, but present: “they love”, with no sign. Keep the imperfect’s <b>-bā-</b>."
          },
          clues: [
            { say: "Keep the tense: the imperfect’s sign has an <b>a</b>, not a <b>u</b>.", eliminates: "amābunt" },
            { say: "The plural of “he / she / it” is “they”: <b>-nt</b>.", eliminates: "amābāmus" }
          ],
          why: "To make it plural, change only the ending: <b>-t</b>, “he / she / it”, becomes <b>-nt</b>, “they”. The sign stays: <b>amābant</b>, “they used to love”." },
        { id: "c5-who-10", type: "choice", shuffle: true, prompt: "What does the highlighted verb mean here?",
          words: [x("Saepe", "saepe", "often"), ME(), P(VT("laudābās", "laudō", "praise", "imperfect"), ".")],
          translation: "You (sg.) often <b>used to praise</b> me.",
          options: meanings([["impf.2s", "you (sg.) used to praise"], ["fut.2s", "you (sg.) will praise"], ["impf.3s", "he / she / it used to praise"], ["impf.2p", "you (pl.) used to praise"]]), answer: "impf.2s",
          whyNot: {
            "fut.2s": "“You (sg.) will praise” would be <i>laudābis</i>, with <b>-bi-</b>. <i>Laudābās</i> has <b>-bā-</b>: the imperfect.",
            "impf.3s": "“He / she / it used to praise” would be <i>laudābat</i>, with <b>-t</b>. <i>Laudābās</i> ends in <b>-s</b>.",
            "impf.2p": "“You (pl.) used to praise” would be <i>laudābātis</i>, with <b>-tis</b>. A lone <b>-s</b> is one person."
          },
          clues: [
            { say: "The sign is <b>-bā-</b>: the imperfect, “was praising” or “used to praise”.", eliminates: "fut.2s" },
            { say: "A lone <b>-s</b> is “you (sg.)”: one person.", eliminates: "impf.2p" }
          ],
          why: "Read the sign, then the ending: <b>-bā-</b>, the imperfect, and a lone <b>-s</b>, “you (sg.)”: <b>laudābās</b>. With <i>saepe</i>, “often”, “used to praise” sounds best." }
      ]
    },

    /* ============================ FILE 3 ============================ */
    {
      id: "c5-er", n: 3, title: "Describing Words in -er",
      blurb: "līber keeps its e, pulcher and noster drop it. Match each one to its noun.",
      briefing: [
        { mood: "wave",
          say: "Chapter 5 brings three new describing words that end in <b>-er</b>: <i>līber</i>, “free”, <i>pulcher</i>, “beautiful”, and <i>noster</i>, “our”." },
        { mood: "think", show: "recap",
          say: "Remember <i>puer</i> and <i>ager</i>? <i>Puer</i> keeps its e: <i>puerī</i>. <i>Ager</i> drops it: <i>agrī</i>. <i>Līber</i> keeps its e: <i>lībera</i>. <i>Pulcher</i> and <i>noster</i> drop it: <i>pulchra</i>, <i>nostra</i>." },
        { mood: "point",
          say: "The word list shows which: <i>līber, lībera, līberum</i>; <i>pulcher, pulchra, pulchrum</i>. After that they go just like <i>magnus</i>: <b>-a</b> with a feminine noun, <b>-um</b> with a neuter one." },
        { mood: "search", point: "notebook", chart: "c05-liber",
          say: "A describing word matches its noun in gender, number and case, even when the endings differ: <i>nauta noster</i>, “our sailor”. The charts of <i>līber</i> and <i>pulcher</i> are in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "endings",
        items: [
          { ending: "līber-", k: "nom", number: "singular", example: "lībera", meaning: "free: keeps the e", hook: "The feminine in the word list shows the base: lībera, pulchra, nostra." },
          { ending: "pulchr-", k: "nom", number: "singular", example: "pulchra", meaning: "beautiful: drops the e", hook: "The feminine in the word list shows the base: lībera, pulchra, nostra." },
          { ending: "nostr-", k: "nom", number: "singular", example: "nostra", meaning: "our: drops the e", hook: "The feminine in the word list shows the base: lībera, pulchra, nostra." }
        ]
      },
      questions: [
        { id: "c5-er-1", type: "choice", shuffle: true,
          prompt: "Which describing word <b>keeps</b> its e in every form?",
          options: [formSub("līber", "free"), formSub("pulcher", "beautiful"), formSub("noster", "our")], answer: "līber",
          whyNot: {
            "pulcher": "<i>Pulcher</i> drops its e: <i>pulchra</i>, <i>pulchrum</i>, like <i>ager</i>, <i>agrī</i>.",
            "noster": "<i>Noster</i> drops its e: <i>nostra</i>, <i>nostrum</i>, like <i>ager</i>, <i>agrī</i>."
          },
          clues: [
            { say: "Look at the word list: <i>pulcher, pulchra, pulchrum</i>. Is the e still there?", eliminates: "pulcher" },
            { say: "“Our country” is <i>patria nostra</i>. Where did the e of <i>noster</i> go?" }
          ],
          why: "Look at the word list: <i>līber, lībera, līberum</i>. The e stays in every form, just as <i>puer</i> keeps it in <i>puerī</i>: <b>līber</b>." },
        { id: "c5-er-2", type: "choice", shuffle: true, gap: true,
          prompt: "How do you say “a <u>beautiful</u> rose”?",
          words: [n("rosa", "nom", "rosa"), T(n("pulchra", "nom", "pulcher", { tag: "describes rosa" }))],
          translation: "a <b>beautiful</b> rose",
          options: forms(["pulchra", "pulcher", "pulchrum", "pulchrae"]), answer: "pulchra",
          whyNot: {
            "pulcher": "<i>Pulcher</i> is masculine: <i>puer pulcher</i>. <i>Rosa</i> is feminine.",
            "pulchrum": "<i>Pulchrum</i> goes with a neuter noun, <i>dōnum pulchrum</i>, or a masculine direct object. <i>Rosa</i> is feminine.",
            "pulchrae": "<i>Pulchrae</i> is feminine, but it means “of” or “to”, or more than one: <i>rosae pulchrae</i>."
          },
          clues: [
            { say: "<i>Rosa</i> is feminine, and <b>-a</b> is the feminine’s plain ending, as in <i>magna</i>.", eliminates: "pulchrum" },
            { say: "One rose, and nothing “of” or “to” it.", eliminates: "pulchrae" }
          ],
          why: "Find the noun: <i>rosa</i> is feminine, singular, nominative. A describing word copies all three: <b>pulchra</b>. The e of <i>pulcher</i> drops out, as in <i>agrī</i>." },
        { id: "c5-er-3", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Our</u> sailors were praising the poet.” Which form is “our”?",
          words: [n("Nautae", "nom", "nauta"), T(n("nostrī", "nom", "noster", { tag: "describes nautae" })), n("poētam", "acc", "poēta"), P(v("laudābant", "laudō", "(they) were praising"), ".")],
          translation: "<b>Our</b> sailors were praising the poet.",
          options: forms(["nostrī", "nostrae", "noster", "nostrōs"]), answer: "nostrī",
          whyNot: {
            "nostrae": "<i>Nostrae</i> is feminine. <i>Nauta</i> ends in -a, but a sailor is masculine.",
            "noster": "<i>Noster</i> is one: <i>nauta noster</i>. <i>Laudābant</i> needs more than one sailor.",
            "nostrōs": "<i>Nostrōs</i> goes with a direct object. The sailors do the praising: they are the subject."
          },
          clues: [
            { say: "<i>Nauta</i> looks feminine, but sailors are <b>masculine</b>, like <i>poēta</i> and <i>agricola</i>.", eliminates: "nostrae" },
            { say: "<i>Laudābant</i> ends in <b>-nt</b>: more than one sailor is the subject.", eliminates: "noster" }
          ],
          why: "Find the noun: <i>nautae</i>, masculine, plural, nominative here. A describing word copies all three, not the letters: <b>nostrī</b>." },
        { id: "c5-er-4", type: "choice", shuffle: true, gap: true,
          prompt: "“I will give <u>beautiful</u> gifts to my daughter.” Which form is “beautiful”?",
          words: [n("Fīliae", "dat", "fīlia"), n("meae", "dat", "meus", { tag: "describes fīliae" }), n("dōna", "acc", "dōnum"), T(n("pulchra", "acc", "pulcher", { tag: "describes dōna" })), P(v("dabō", "dō", "I will give"), ".")],
          translation: "I will give <b>beautiful</b> gifts to my daughter.",
          options: forms(["pulchra", "pulchrās", "pulchrōs", "pulchram"]), answer: "pulchra",
          whyNot: {
            "pulchrās": "<i>Pulchrās</i> goes with feminine things, like <i>rosās</i>. <i>Dōna</i> is neuter.",
            "pulchrōs": "<i>Pulchrōs</i> goes with masculine things, like <i>agrōs</i>. <i>Dōna</i> is neuter.",
            "pulchram": "<i>Pulchram</i> is feminine and singular. <i>Dōna</i> is neuter and plural."
          },
          clues: [
            { say: "<i>Dōnum</i> is <b>neuter</b>. A neuter plural ends in <b>-a</b>, as subject or as object.", eliminates: "pulchrās" },
            { say: "More than one gift: the word is plural.", eliminates: "pulchram" }
          ],
          why: "Find the noun: <i>dōna</i>, neuter, plural. A neuter plural ends in <b>-a</b>, so its partner is <b>pulchra</b>. That <b>-a</b> is not feminine here!" },
        { id: "c5-er-5", type: "choice", shuffle: true, gap: true,
          prompt: "“A <u>free</u> people will overcome the danger.” Which form is “free”?",
          words: [n("Populus", "nom", "populus"), T(n("līber", "nom", "līber", { tag: "describes populus" })), n("perīculum", "acc", "perīculum"), P(v("superābit", "superō", "will overcome"), ".")],
          translation: "A <b>free</b> people will overcome the danger.",
          options: forms(["līber", "lībera", "līberum", "līberī"]), answer: "līber",
          whyNot: {
            "lībera": "<i>Lībera</i> is feminine. <i>Populus</i> is masculine, like <i>amīcus</i>.",
            "līberum": "<i>Līberum</i> goes with a neuter noun or a masculine direct object. The people are the subject.",
            "līberī": "<i>Līberī</i> means “of”, or more than one. One people is the subject here."
          },
          clues: [
            { say: "<i>Populus</i> is masculine, so its partner is not feminine.", eliminates: "lībera" },
            { say: "<i>Superābit</i> ends in <b>-t</b>: one subject, singular.", eliminates: "līberī" }
          ],
          why: "Find the noun: <i>populus</i>, masculine, singular, nominative. Its partner copies all three: <b>līber</b>. Like <i>puer</i>, it has no <b>-us</b> in the nominative." },
        { id: "c5-er-6", type: "choice", shuffle: true, gap: true,
          prompt: "“We will always love <u>our</u> country.” Which form is “our”?",
          words: [n("Patriam", "acc", "patria"), T(n("nostram", "acc", "noster", { tag: "describes patriam" })), x("semper", "semper", "always"), P(v("amābimus", "amō", "we will love"), ".")],
          translation: "We will always love <b>our</b> country.",
          options: forms(["nostram", "nostrā", "nostrae", "nostrum"]), answer: "nostram",
          whyNot: {
            "nostrā": "<i>Nostrā</i> is the ablative: “by, with, from”. <i>Patriam</i> gets the love: a direct object.",
            "nostrae": "<i>Nostrae</i> means “of our” or “to our”, or more than one. <i>Patriam</i> is one country, the direct object.",
            "nostrum": "<i>Nostrum</i> is masculine or neuter. <i>Patria</i> is feminine."
          },
          clues: [
            { say: "<i>Patria</i> is feminine.", eliminates: "nostrum" },
            { say: "<i>Patriam</i> ends in <b>-am</b>: the direct object. Its partner ends the same way.", eliminates: "nostrae" }
          ],
          why: "Find the noun: <i>patriam</i>, feminine, singular, accusative, the direct object. Its partner copies all three: <b>nostram</b>, the country we will love." },
        { id: "c5-er-7", type: "choice", shuffle: true,
          prompt: "Which word does the highlighted <i>pulchrae</i> describe?",
          words: [n("Fēminae", "dat", "fēmina"), n("puer", "nom", "puer"), T(n("pulchrae", "dat", "pulcher", { tag: "describes fēminae" })), n("rosam", "acc", "rosa"), P(v("dabat", "dō", "was giving"), ".")],
          translation: "The boy was giving a rose to the <b>beautiful</b> woman.",
          options: forms(["fēminae", "puer", "rosam"]), answer: "fēminae",
          whyNot: {
            "puer": "<i>Puer</i> is masculine, and <i>pulchrae</i> is feminine. A describing word and its noun share their gender.",
            "rosam": "<i>Rosam</i> is feminine, but accusative, with <b>-am</b>. Its partner would be <i>pulchram</i>, not <i>pulchrae</i>."
          },
          clues: [
            { say: "<i>Pulchrae</i> is feminine. Is a boy feminine?", eliminates: "puer" },
            { say: "Partners share gender, number and case. Which feminine word ends in <b>-ae</b> too?" }
          ],
          why: "Look for the noun with the same gender, number and case: <b>fēminae</b>. Both words are feminine, dative, singular: “to the beautiful woman”." },
        { id: "c5-er-8", type: "choice", shuffle: true, gap: true,
          prompt: "How do you say “the fame of a <u>free</u> country”?",
          words: [n("fāma", "nom", "fāma"), n("patriae", "gen", "patria"), T(n("līberae", "gen", "līber", { tag: "describes patriae" }))],
          translation: "the fame of a <b>free</b> country",
          options: forms(["līberae", "līberī", "lībera", "līberā"]), answer: "līberae",
          whyNot: {
            "līberī": "<i>Līberī</i> is masculine or neuter. <i>Patria</i> is feminine.",
            "lībera": "With a feminine noun, <i>lībera</i> is the nominative: the subject. You need “<b>of</b> a free country”: the genitive.",
            "līberā": "<i>Līberā</i> is the ablative: “by, with, from”. You need “<b>of</b>”."
          },
          clues: [
            { say: "<i>Patria</i> is feminine.", eliminates: "līberī" },
            { say: "“Of” is the genitive. The feminine genitive singular ends in <b>-ae</b>, as in <i>patriae</i>.", eliminates: "līberā" }
          ],
          why: "Find the noun: <i>patriae</i>, “of a country”, feminine, genitive, singular. Its partner copies all three: <b>līberae</b>. <i>Līber</i> keeps its e." },
        { id: "c5-er-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The sky is <u>beautiful</u>.” Which form is “beautiful”?",
          words: [n("Caelum", "nom", "caelum"), T(n("pulchrum", "nom", "pulcher", { tag: "describes caelum" })), P(v("est", "sum", "is"), ".")],
          translation: "The sky is <b>beautiful</b>.",
          options: forms(["pulchrum", "pulcher", "pulchra", "pulchrī"]), answer: "pulchrum",
          whyNot: {
            "pulcher": "<i>Pulcher</i> is masculine. <i>Caelum</i> is neuter, like <i>dōnum</i>.",
            "pulchra": "<i>Pulchra</i> is feminine, or neuter plural. There is one sky.",
            "pulchrī": "<i>Pulchrī</i> means “of”, or more than one. One sky is the subject."
          },
          clues: [
            { say: "<i>Caelum</i> ends in <b>-um</b>: a neuter noun, like <i>dōnum</i> and <i>bellum</i>.", eliminates: "pulcher" },
            { say: "One sky, and <i>est</i> is singular.", eliminates: "pulchra" }
          ],
          why: "Find the noun: <i>caelum</i>, neuter, singular, nominative. Its describing word copies all three: <b>pulchrum</b>. With <i>est</i>, it tells what the sky is like." },
        { id: "c5-er-10", type: "choice", shuffle: true, gap: true,
          prompt: "“We will dine in <u>our</u> field.” Which form is “our”?",
          words: [IN(true), n("agrō", "abl", "ager", { tag: "after in" }), T(n("nostrō", "abl", "noster", { tag: "describes agrō" })), P(v("cēnābimus", "cēnō", "we will dine"), ".")],
          translation: "We will dine in <b>our</b> field.",
          options: forms(["nostrō", "nostrum", "nostrā", "noster"]), answer: "nostrō",
          whyNot: {
            "nostrum": "<i>Nostrum</i> goes with a direct object or a neuter noun. After <i>in</i>, <i>agrō</i> is ablative.",
            "nostrā": "<i>Nostrā</i> is ablative, but feminine. <i>Ager</i> is masculine, like <i>puer</i>.",
            "noster": "<i>Noster</i> is the subject form. Here <i>in</i> means “in”, and <i>agrō</i> is ablative: its partner must be too."
          },
          clues: [
            { say: "<i>In</i> takes the ablative: <i>agrō</i>. Its partner is ablative too.", eliminates: "noster" },
            { say: "<i>Ager</i> is masculine: <i>ager</i>, <i>agrī</i>.", eliminates: "nostrā" }
          ],
          why: "Find the noun: after <i>in</i>, <i>agrō</i> is masculine, ablative, singular. Its partner copies all three: <b>nostrō</b>. Both drop their e: <i>agrō</i>, <i>nostrō</i>." }
      ]
    },

    /* ============================ FILE 4 ============================ */
    {
      id: "c5-final", n: 4, title: "Final Files: Chapter 5",
      blurb: "New tenses, -er describing words and every job, mixed.",
      briefing: [
        { mood: "wave", say: "Last file of the chapter, detective! Every sentence here has a verb in a new tense, a describing word in <b>-er</b>, or both." },
        { mood: "point", show: "recap",
          say: "The jobs have not changed. A verb in the imperfect or the future still needs its subject, and a noun’s ending still tells its job." },
        { mood: "think",
          say: "So use the whole method. Find the verb and read its sign and its ending. Then ask the detective questions about the highlighted word." },
        { mood: "proud", say: "Solve this one and chapter 5 is closed. Let’s go!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "Subject: who does it? It matches the verb’s ending." },
          { k: "acc", text: "Direct object: what gets the action?" },
          { k: "dat", text: "Indirect object: who receives it?" },
          { k: "gen", text: "Possession: whose is it?" },
          { k: "abl", text: "By, with or from what? Also after in and sine." },
          { k: "voc", text: "Direct address: who is being talked to?" }
        ]
      },
      questions: [
        { id: "c5-fin-1", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Puellae", "nom", "puella"), T(n("poētae", "dat", "poēta")), n("rosās", "acc", "rosa"), P(v("dabunt", "dō", "(they) will give"), ".")],
          translation: "The girls will give roses <b>to the poet</b>.",
          options: jobs(["dat", "gen", "nom", "acc"]), answer: "dat",
          whyNot: {
            gen: "If <i>poētae</i> meant “of the poet”, nobody would receive the roses. <i>Dabunt</i> is a giving verb.",
            nom: "The subject is <i>Puellae</i>, the girls, at the front. Two subjects would need <i>et</i>.",
            acc: "The roses, <i>rosās</i>, get the action. A poet as direct object would be <i>poētam</i>."
          },
          clues: [
            { say: "<b>Dabunt</b> is a giving verb, and giving needs a receiver.", eliminates: "gen" },
            { say: "<i>Rosās</i>, with <b>-ās</b>, is what gets given.", eliminates: "acc" }
          ],
          why: "Ask who receives. With a giving verb like <i>dabunt</i>, the receiver is the dative: <b>poētae</b>, “to the poet”, the indirect object." },
        { id: "c5-fin-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Fīliī", "nom", "fīlius")), n("nostrī", "nom", "noster", { tag: "describes fīliī" }), n("agricolam", "acc", "agricola"), P(v("iuvābant", "iuvō", "(they) were helping"), ".")],
          translation: "<b>Our sons</b> were helping the farmer.",
          options: jobs(["nom", "gen", "voc", "acc"]), answer: "nom",
          whyNot: {
            gen: "If <i>Fīliī</i> meant “of the son”, who would do the helping? <i>Iuvābant</i> ends in <b>-nt</b>: more than one helper.",
            voc: "No <i>Ō</i> and no comma: nobody is being talked to.",
            acc: "The one who gets help is <i>agricolam</i>, with <b>-am</b>. Sons who get the action would be <i>fīliōs</i>."
          },
          clues: [
            { say: "<i>Iuvābant</i> ends in <b>-nt</b>: “they were helping”. Who are they?", eliminates: "gen" },
            { say: "No <i>Ō</i> and no comma, so nobody is being called.", eliminates: "voc" }
          ],
          why: "Ask who does it: <i>iuvābant</i> ends in <b>-nt</b>, so a plural subject, in the nominative: <b>Fīliī</b>, with <i>nostrī</i>. The farmer gets the help." },
        { id: "c5-fin-3", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Magister", "nom", "magister"), T(n("verba", "acc", "verbum")), n("pulchra", "acc", "pulcher", { tag: "describes verba" }), P(v("laudābit", "laudō", "will praise"), ".")],
          translation: "The teacher will praise the beautiful <b>words</b>.",
          options: jobs(["acc", "nom", "gen", "dat"]), answer: "acc",
          whyNot: {
            nom: "<i>Laudābit</i> has one doer: <i>Magister</i>, the teacher. <i>Verba</i> ends in <b>-a</b> because it is neuter plural.",
            gen: "“Of the words” would be <i>verbōrum</i>, with the long ending. The teacher praises the words themselves.",
            dat: "“To the words” would be <i>verbīs</i>. And praising is not giving."
          },
          clues: [
            { say: "<i>Laudābit</i> ends in <b>-t</b>: one doer. That is <i>Magister</i>, the teacher.", eliminates: "nom" },
            { say: "Praising is not giving, so nobody receives anything.", eliminates: "dat" }
          ],
          why: "Ask who does it, then what gets it: <i>Magister</i> praises, so <b>verba</b> gets the praise. A neuter plural <b>-a</b> fits either job: here, direct object." },
        { id: "c5-fin-4", type: "choice", shuffle: false, prompt: TENSE_PROMPT,
          words: [TUM(true), n("nautae", "nom", "nauta"), n("fortūnam", "acc", "fortūna"), x("semper", "semper", "always"), P(VT("culpābant", "culpō", "blame", "imperfect"), ".")],
          translation: "At that time the sailors <b>were</b> always <b>blaming</b> fortune.",
          options: tenses({ pres: "blame, are blaming", impf: "were blaming, used to blame", fut: "will blame" }), answer: "impf",
          whyNot: {
            pres: "The present would be <i>culpant</i>, with no sign. Here a b follows the stem <i>culpā-</i>.",
            fut: "The future would be <i>culpābunt</i>, with a u: <b>-bunt</b>. Here the letter after the b is an a."
          },
          clues: [
            { say: "There is a b after the stem <i>culpā-</i>: not the present.", eliminates: "pres" },
            { say: "<i>Tum</i> means “then, at that time”. Now look at the letter after the b." }
          ],
          why: "Look at the letter after the b: an <b>a</b>, the imperfect’s sign, then <b>-nt</b>: <b>culpābant</b>. The sailors <b>were</b> always <b>blaming</b> fortune." },
        { id: "c5-fin-5", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [O(), P(n("amīce", "voc", "amīcus"), ","), T(n("tē", "acc", "tē")), CRAS(), P(v("vocābimus", "vocō", "we will call"), ".")],
          translation: "O friend, we will call <b>you</b> tomorrow.",
          options: jobs(["acc", "nom", "voc", "dat"]), answer: "acc",
          whyNot: {
            nom: "<i>Vocābimus</i> ends in <b>-mus</b>: “we” do the calling. <i>Tē</i> is not the subject.",
            voc: "<i>Ō amīce</i> is the direct address. <i>Tē</i>, the same friend, is the one we will call: the direct object.",
            dat: "Calling is not giving. Nobody receives anything here."
          },
          clues: [
            { say: "<i>Vocābimus</i> ends in <b>-mus</b>: “we” do the calling. So <i>tē</i> is not the subject.", eliminates: "nom" },
            { say: "Calling is not giving: nobody receives.", eliminates: "dat" }
          ],
          why: "Ask who gets the action: we call, and <b>tē</b>, “you (sg.)”, is the one called. That is the direct object, like <i>mē</i>." },
        { id: "c5-fin-6", type: "choice", shuffle: true, gap: true,
          prompt: "“Tomorrow <u>you (pl.) will see</u> our fields.” Which form fills the gap?",
          words: [CRAS(true), n("agrōs", "acc", "ager"), n("nostrōs", "acc", "noster", { tag: "describes agrōs" }), T(P(v("vidēbitis", "videō", "you (pl.) will see"), "."))],
          translation: "Tomorrow <b>you (pl.) will see</b> our fields.",
          options: forms(["vidēbitis", "vidēbātis", "vidētis", "vidēbimus"]), answer: "vidēbitis",
          whyNot: {
            "vidēbātis": "<i>Vidēbātis</i> is the imperfect, “you (pl.) were seeing”. <i>Crās</i> needs the future.",
            "vidētis": "<i>Vidētis</i> is the present, “you (pl.) see”, with no sign. <i>Crās</i> needs the future’s <b>-bi-</b>.",
            "vidēbimus": "<i>Vidēbimus</i> is “we will see”. “You (pl.)” ends in <b>-tis</b>."
          },
          clues: [
            { say: "<i>Crās</i>, “tomorrow”: the future, with <b>-bi-</b>.", eliminates: "vidēbātis" },
            { say: "“You (pl.)” ends in <b>-tis</b>.", eliminates: "vidēbimus" }
          ],
          why: "Ask when and who: <i>crās</i> calls for the future’s <b>-bi-</b>, “you (pl.)” for <b>-tis</b>: <b>vidēbitis</b>. <i>Nostrōs</i> agrees with <i>agrōs</i>: masculine, accusative, plural." },
        { id: "c5-fin-7", type: "sentence", shuffle: false, prompt: AE_PROMPT,
          words: [n("Poēta", "nom", "poēta"), n("glōriam", "acc", "glōria"), T(n("patriae", "gen", "patria")), n("nostrae", "gen", "noster", { tag: "describes patriae" }), P(v("laudābat", "laudō", "was praising"), ".")],
          translation: "The poet was praising the glory <b>of our country</b>.",
          options: aeSuspects(), answer: "gen",
          whyNot: {
            dat: "The dative is the one who <b>receives</b>. Praising is not giving: nobody receives anything.",
            nom: "<i>Laudābat</i> has one doer: <i>Poēta</i>. Countries as subject would need <b>-nt</b>."
          },
          clues: [
            { say: "<i>Laudābat</i> has one doer: <i>Poēta</i>. So <i>patriae</i> is not a plural subject.", eliminates: "nom" },
            { say: "Praising is not giving. Does anyone receive anything?" }
          ],
          why: "Ask “whose glory?” The country’s. A word that tells whose is the genitive: <b>patriae</b>, “of our country”." },
        { id: "c5-fin-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Puerī", "nom", "puer"), SINE(), T(n("magistrō", "abl", "magister", { tag: "after sine" })), NON(), P(v("errābunt", "errō", "(they) will wander"), ".")],
          translation: "The boys will not wander without <b>the teacher</b>.",
          options: jobs(["abl", "dat", "acc", "gen"]), answer: "abl",
          whyNot: {
            dat: "<b>-ō</b> can be dative, but <i>sine</i>, “without”, takes the ablative, and nobody receives anything.",
            acc: "A teacher as direct object would be <i>magistrum</i>, with <b>-um</b>.",
            gen: "“Of the teacher” would be <i>magistrī</i>, with <b>-ī</b>. <i>Sine</i> takes the ablative."
          },
          clues: [
            { say: "Look at the little word in front: <i>sine</i>, “without”. Which case does it take?", eliminates: "dat" },
            { say: "<b>-ō</b> is never the direct object’s ending. That is <b>-um</b>.", eliminates: "acc" }
          ],
          why: "Look at the little word in front: <i>sine</i>, “without”, takes the ablative: <b>magistrō</b>. <i>Magister</i> drops its e, like <i>ager</i> and <i>noster</i>." },
        { id: "c5-fin-9", type: "choice", shuffle: true, prompt: FORM_PROMPT,
          words: [O(), n("fīlia", "voc", "fīlia"), P(n("mea", "voc", "meus", { tag: "describes fīlia" }), ","), CRAS(), ME(), P(VT("iuvābis", "iuvō", "help", "future"), ".")],
          translation: "O my daughter, tomorrow <b>you (sg.) will help</b> me.",
          options: cells([["fut.2s", "you (sg.) will help"], ["impf.2s", "you (sg.) were helping"], ["fut.3s", "he / she / it will help"], ["fut.2p", "you (pl.) will help"]]), answer: "fut.2s",
          whyNot: {
            "impf.2s": "The imperfect would be <i>iuvābās</i>, with <b>-bā-</b>. Here the sign is <b>-bi-</b>: the future.",
            "fut.3s": "“He / she / it will help” would be <i>iuvābit</i>, with <b>-t</b>. A lone <b>-s</b> is “you (sg.)”.",
            "fut.2p": "“You (pl.) will help” would be <i>iuvābitis</i>, with <b>-tis</b>. One daughter: a lone <b>-s</b>."
          },
          clues: [
            { say: "The sign is <b>-bi-</b>, and <i>crās</i> means “tomorrow”.", eliminates: "impf.2s" },
            { say: "Someone talks to one daughter: <i>Ō fīlia</i>. A lone <b>-s</b> is “you (sg.)”.", eliminates: "fut.2p" }
          ],
          why: "Read the sign, then the ending: <b>-bi-</b> is the future, a lone <b>-s</b> is “you (sg.)”: <b>iuvābis</b>. One daughter is talked to." },
        { id: "c5-fin-10", type: "sentence", shuffle: false, prompt: AE_PROMPT,
          words: [T(n("Agricolae", "dat", "agricola")), n("nostrō", "dat", "noster", { tag: "describes agricolae" }), n("dōnum", "acc", "dōnum"), P(v("dabāmus", "dō", "we were giving"), ".")],
          translation: "We were giving a gift <b>to our farmer</b>.",
          options: aeSuspects(), answer: "dat",
          whyNot: {
            gen: "“Of our farmer” would be <i>agricolae nostrī</i>, with <b>-ī</b>. Here <i>nostrō</i> ends in <b>-ō</b>.",
            nom: "<i>Dabāmus</i> ends in <b>-mus</b>: “we” are giving, not the farmer."
          },
          clues: [
            { say: "<i>Dabāmus</i> ends in <b>-mus</b>: “we” do the giving.", eliminates: "nom" },
            { say: "<i>Nostrō</i> goes with <i>Agricolae</i>. Which jobs can <b>-ō</b> have?" }
          ],
          why: "Let the partner decide: <i>nostrō</i> can be dative, not genitive or nominative, and giving needs a receiver: <b>Agricolae</b>, dative." }
      ]
    }
  ];

  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["5"] = {
    chapter: 5,
    grade: 6,
    title: "Future and imperfect",
    bookTitle: "First and Second Conjugations: Future and Imperfect; Adjectives in -er",
    method: [
      { title: "Find the verb", text: "Read its sign: none for the present, -bā- for the imperfect, -bi- for the future (-bō, -bunt)." },
      { title: "Who does it?", text: "The last letters say who: -ō or -m I, -s you (sg.), -t he / she / it, -mus we, -tis you (pl.), -nt they. Find the subject that matches." },
      { title: "Ask the questions", text: "Whose? Who receives? What gets the action? A describing word in -er has its noun’s gender, number and case." }
    ],
    /* the Notebook's word list: every word of the Latin sentences with its full
       dictionary entry */
    wordList: {
      intro: "Every Latin word from the sentences of the case files, with its full dictionary entry. For a noun: the word, its genitive, its gender (m. = masculine, f. = feminine, n. = neuter) and its meaning. For a describing word: its three forms. For a verb: its principal parts.",
      groups: [
        { title: "Verbs (principal parts; the imperfect and the future are new)", items: [
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "cēnō, cēnāre, cēnāvī, cēnātum", en: "to dine" },
          { la: "cōnservō, cōnservāre, cōnservāvī, cōnservātum", en: "to preserve, to conserve, to maintain" },
          { la: "culpō, culpāre, culpāvī, culpātum", en: "to blame, to censure" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer (a short a in <i>dare</i>, <i>dabam</i>, <i>dabō</i>)" },
          { la: "errō, errāre, errāvī, errātum", en: "to wander; to go astray, to make a mistake" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold; to consider" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist (<i>est</i>, “is”)" },
          { la: "superō, superāre, superāvī, superātum", en: "to be above, to surpass; to overcome, to conquer" },
          { la: "terreō, terrēre, terruī, territum", en: "to frighten, to terrify" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "fāma, fāmae", note: "f.", en: "rumor, report; fame, reputation" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "fortūna, fortūnae", note: "f.", en: "fortune, luck" },
          { la: "glōria, glōriae", note: "f.", en: "glory, fame" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "patria, patriae", note: "f.", en: "fatherland, native land, (one’s) country" },
          { la: "pecūnia, pecūniae", note: "f.", en: "money" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rosa, rosae", note: "f.", en: "rose" }
        ] },
        { title: "Nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "caelum, caelī", note: "n.", en: "sky, heaven" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher (<i>magistra</i>, a woman teacher, is first declension)" },
          { la: "perīculum, perīculī", note: "n.", en: "danger, risk" },
          { la: "populus, populī", note: "m.", en: "the people, a people, a nation" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "verbum, verbī", note: "n.", en: "word" }
        ] },
        { title: "Describing words (adjectives; the ones in -er are new)", items: [
          { la: "līber, lībera, līberum", en: "free (keeps its e)" },
          { la: "meus, mea, meum", en: "my" },
          { la: "multus, multa, multum", en: "much, many" },
          { la: "noster, nostra, nostrum", en: "our, ours (drops its e)" },
          { la: "pulcher, pulchra, pulchrum", en: "beautiful, handsome, fine (drops its e)" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" }
        ] },
        { title: "Other words", items: [
          { la: "crās", en: "tomorrow" },
          { la: "in", note: "preposition (takes the ablative)", en: "in, on" },
          { la: "mē", en: "me, myself" },
          { la: "nōn", en: "not" },
          { la: "Ō", en: "O! (calling out to someone)" },
          { la: "saepe", en: "often" },
          { la: "semper", en: "always" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" },
          { la: "tē", en: "you, yourself (one person)" },
          { la: "tum", en: "then, at that time" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
