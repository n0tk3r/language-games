/*!
 * Case Detective: more case files of Wheelock's chapter 7 (6th grade, Latin IA), add-on "7b".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["7b"] and has no other effect. The game loads it with the
 * unit of chapter 7 (js/units/ch07.js; see the list of units in js/courses.js) and adds its files to that unit:
 * the files come after the unit's own, and the word list below is joined to the unit's list.
 *
 * Strings named say / why / prompt / translation, and the texts in whyNot, may contain the inline tags <b>,
 * <i> and <u> only. Everything else is plain text: file titles and blurbs, recap items, option labels and
 * subs, a word's g and tag.
 *
 * Shape: the files have the shape of the files of CD_DATA and CD_UNITS["7"] (see the headers of js/data.js
 * and js/units/ch07.js). The add-on adds no job, no chart and no method: its files use the unit's.
 *
 * CD_MORE["7b"] = {
 *   chapter: 7, grade: 6,
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // only the entries ch07.js lacks
 *   files: [
 *     c7-three  Three Declensions, One Ending: one ending in three declensions (-us, -a, -um, -ī, -e, -is, -ō,
 *               -ibus against -īs); the cases a form can be out of a sentence (hominibus); which of four
 *               dictionary entries is written right.
 *     c7-pairs  Same Word, Two Jobs: five pairs of sentences that share a form (rēgēs; rēgis and rēgī; carmen;
 *               virginēs; hominibus), as on the class's test. The two questions of a pair come one after the
 *               other the first time; later rounds are shuffled by the game, so each question stands alone,
 *               decided by its own sentence.
 *     c7-test   Mock Test: Chapters 5 to 7. Part 1: verbs in three tenses. Part 2: chapter 7's words (entries,
 *               forms, meanings, the principal parts of audeō). Part 3: two sentences that share the word
 *               rēgēs. "marks" holds the points of each question in order, as the class's paper scores its
 *               three parts: 1 in parts 1 and 2, 2 in part 3, 20 in all.
 *   ]
 * }
 *
 * Words: chapters 1 to 7 of the vocabulary file only. Every lemma is a headword of that file letter for letter,
 * and every word-list entry is its full dictionary entry. Every Latin card and every Latin word of a text is a
 * real form of a word of chapters 1 to 7, macrons as the book prints them. Verbs: the present, imperfect and
 * future, the imperative and the infinitive of the first and second conjugations, possum and audeō; a perfect
 * only inside a dictionary entry. necō is asked once, for its meaning, in no sentence.
 * Option keys: a Latin card's key is its form or the words it shows (latin: true); a job card, and a card that
 * names a case and a number, has the key of the case; a card that names a person, number and tense, or gives
 * the English of one form, has the key of that cell ("impf.3s": the cell keys of js/verbdrill.js).
 * A verb that is itself the question (VT below) shows only its dictionary meaning on a tap, so the tap never
 * tells the tense or the person; its tag, shown after the answer, names the tense.
 * A word's tag: "describes X" (a describing word and its noun X); "after sine", "after dē", "after sub" (an
 * ablative after its preposition).
 * (2.13.4) The alibis (whyNot) and case notes (why) teach the step and the rule, not the answer alone.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* the meaning of each noun and describing word: shown when a word is tapped, so it never tells the case */
  var LEX = {
    "agricola": "farmer", "amīcus": "friend", "carmen": "song, poem", "cīvitās": "state, citizenship",
    "fīlius": "son", "homō": "human being, man", "pāx": "peace", "pecūnia": "money", "populus": "people, nation",
    "puella": "girl", "rēgīna": "queen", "rēx": "king", "rosa": "rose", "uxor": "wife", "virgō": "maiden",
    "bonus": "good, kind", "magnus": "great, big"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun or describing word */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss) { return { w: form, r: "verb", lemma: lemma, g: gloss }; }
  /** the verb that is the question: its dictionary meaning only, and its tense as the tag after the answer */
  function VT(form, lemma, meaning, tense) { return { w: form, r: "verb", lemma: lemma, g: meaning, t: true, tag: tense }; }
  /** a word without a case of its own to find (a preposition, an adverb) */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }
  /** a describing word: its label names the noun it goes with */
  function A(word, noun) { word.tag = "describes " + noun; return word; }
  /* the prepositions: the noun after them is in the ablative (sub: when nothing moves) */
  function SINE(capital) { return x(capital ? "Sine" : "sine", "sine", "without"); }
  function DE() { return x("dē", "dē", "about; down from"); }
  function SUB() { return x("sub", "sub", "under, up under, close to"); }
  function TUM(capital) { return x(capital ? "Tum" : "tum", "tum", "then, at that time"); }

  /* ---------------------------------------------------------------- options */
  var CASE_NAME = { nom: "Nominative", gen: "Genitive", dat: "Dative", acc: "Accusative", abl: "Ablative", voc: "Vocative" };
  var JOB_NAME = { nom: "Subject", gen: "Possession", dat: "Indirect object", acc: "Direct object", abl: "By, with, from", voc: "Direct address" };
  var ASK = { nom: "Who does it?", gen: "Whose is it?", dat: "Who receives it?", acc: "What gets the action?", abl: "By, with or from what?", voc: "Who is being talked to?" };
  /* the jobs under the names the class uses, the case as the second line */
  function jobs(keys) { return keys.map(function (k) { return { k: k, label: JOB_NAME[k], sub: CASE_NAME[k] }; }); }
  /* a case and a number, with the detective question as the second line */
  function casesPl(keys) { return keys.map(function (k) { return { k: k, label: CASE_NAME[k] + " plural", sub: ASK[k] }; }); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* a cell: "impf.3s" -> "3rd singular, imperfect" (the person, the number and the tense) */
  var PERSON = { "1": "1st", "2": "2nd", "3": "3rd" }, NUMBER = { s: "singular", p: "plural" };
  var TENSE_LOW = { pres: "present", impf: "imperfect", fut: "future" };
  function cellName(key) { var t = key.split("."); return PERSON[t[1].charAt(0)] + " " + NUMBER[t[1].charAt(1)] + ", " + TENSE_LOW[t[0]]; }
  /** cards that name the person, number and tense of a form; list: [[cell, its English], ...] */
  function cells(list) { return list.map(function (p) { return { k: p[0], label: cellName(p[0]), sub: p[1] }; }); }
  /** cards that give the English of a form; list: [[cell, English], ...] */
  function meanings(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  var JOB_PROMPT = "What job does the highlighted word do?";

  /* the two sentences of the test's part 3; they share the word rēgēs (target: the index of the highlighted
     word; the verb of B, when it is the question, shows only its dictionary meaning) */
  function sentenceA(target) {
    var words = [n("Rēgēs", "nom", "rēx"), n("carmen", "acc", "carmen"), n("virginum", "gen", "virgō"), P(v("laudābunt", "laudō", "(they) will praise"), ".")];
    T(words[target]);
    return words;
  }
  function sentenceB(target) {
    var words = [n("Rēgīna", "nom", "rēgīna"), A(n("bona", "nom", "bonus"), "rēgīna"), n("rēgēs", "acc", "rēx"),
      P(target === 3 ? VT("monēbat", "moneō", "warn", "imperfect") : v("monēbat", "moneō", "was warning"), ".")];
    if (target !== 3) { T(words[target]); }
    return words;
  }

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c7-three", n: 5, title: "Three Declensions, One Ending",
      blurb: "-us, -a, -um, -ī: which declension is wearing it?",
      briefing: [
        { mood: "think",
          say: "Three declensions now, and some endings show up in more than one. Same letters, different suspects!" },
        { mood: "point", show: "recap",
          say: "<i>Amīcus</i> and <i>corpus</i> both end in <b>-us</b>. <i>Amīcum</i> and <i>rēgum</i> both end in <b>-um</b>. <i>Amīcī</i> and <i>rēgī</i> both end in <b>-ī</b>. The <b>genitive</b> in the entry tells you whose endings a word wears." },
        { mood: "search", say: "So: first the declension, then the ending. Let’s sort them out. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "corpus: -us, but third declension (corporis), and neuter." },
          { k: "gen", text: "rēgum: -um is “of the kings” here, not an object like amīcum." },
          { k: "dat", text: "rēgī: -ī is “to the king” here, not “of the friend” like amīcī." },
          { k: "abl", text: "rēge: -e is “by, with, from” here, not a call like amīce." }
        ]
      },
      questions: [
        { id: "c7-three-1", type: "choice", shuffle: true,
          prompt: "All four end in <b>-us</b>. Which one is <b>not</b> second declension?",
          options: forms(["tempus", "animus", "populus", "oculus"]), answer: "tempus",
          whyNot: {
            "animus": "<i>Animus, animī</i>: its genitive ends in <b>-ī</b>, so it is second declension, like <i>amīcus</i>.",
            "populus": "<i>Populus, populī</i>: a genitive in <b>-ī</b>. Second declension, like <i>amīcus</i>.",
            "oculus": "<i>Oculus, oculī</i>: a genitive in <b>-ī</b>. Second declension again."
          },
          clues: [
            { say: "The entry of <i>animus</i> is <i>animus, animī</i>: a genitive in <b>-ī</b>. Second declension.", eliminates: "animus" },
            { say: "<i>Populus</i> has the genitive <i>populī</i>: second declension too.", eliminates: "populus" }
          ],
          why: "Read the genitive in the entry, not the <b>-us</b>. A genitive in <b>-ī</b> is second declension, one in <b>-is</b> third: <i>tempus, temporis</i>, so <b>tempus</b>." },
        { id: "c7-three-2", type: "choice", shuffle: true,
          prompt: "All four end in <b>-a</b>. Which one is <b>plural</b>?",
          options: forms(["corpora", "poēta", "rēgīna", "terra"]), answer: "corpora",
          whyNot: {
            "poēta": "<i>Poēta</i> is one poet. More than one would be <i>poētae</i>.",
            "rēgīna": "<i>Rēgīna</i> is one queen: first declension, like <i>puella</i>. Queens would be <i>rēgīnae</i>.",
            "terra": "<i>Terra</i> is one land, first declension. Lands would be <i>terrae</i>."
          },
          clues: [
            { say: "<i>Rēgīna</i> is a word of chapter 7, but first declension, like <i>puella</i>. Its <b>-a</b> is one queen.", eliminates: "rēgīna" },
            { say: "<i>Terra</i> is first declension too. Its plural is <i>terrae</i>.", eliminates: "terra" }
          ],
          why: "Ask which declension each word is. In the first declension a short <b>-a</b> is one: <i>terra</i>. As subject or object, a neuter’s plural ends in <b>-a</b>: <b>corpora</b>, “bodies”." },
        { id: "c7-three-3", type: "choice", shuffle: true,
          prompt: "<i>Hominibus</i> can be two cases. One is the dative plural. Which is the other?",
          options: casesPl(["abl", "gen", "acc", "nom"]), answer: "abl",
          whyNot: {
            gen: "“Of people” is <i>hominum</i>, with <b>-um</b>. <b>-ibus</b> is never genitive.",
            acc: "People who get the action are <i>hominēs</i>, with <b>-ēs</b>.",
            nom: "People who do the action are <i>hominēs</i> too. <b>-ibus</b> is never the subject."
          },
          clues: [
            { say: "“Of people” would end in <b>-um</b>: <i>hominum</i>.", eliminates: "gen" },
            { say: "The subject in the plural ends in <b>-ēs</b>: <i>hominēs</i>.", eliminates: "nom" }
          ],
          why: "Read the ending: <b>-ibus</b>. It is always the dative or ablative plural, like <b>-īs</b> in <i>puellīs</i>: “to people” or “by, with, from people”." },
        { id: "c7-three-4", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Fīlius", "nom", "fīlius"), n("amīcī", "gen", "amīcus"), T(n("rēgī", "dat", "rēx")), n("rosam", "acc", "rosa"), P(v("dat", "dō", "gives"), ".")],
          translation: "The friend’s son gives a rose <b>to the king</b>.",
          options: jobs(["dat", "gen", "nom", "acc"]), answer: "dat",
          whyNot: {
            gen: "“Of the king” would be <i>rēgis</i>, with <b>-is</b>. On <i>rēx</i>, <b>-ī</b> is the dative: “to the king”.",
            nom: "The subject is the giver, <i>Fīlius</i>: <i>dat</i> has one doer. The king as the subject would be <i>rēx</i>.",
            acc: "What gets given is the rose, <i>rosam</i>. The king as the object would be <i>rēgem</i>."
          },
          clues: [
            { say: "“Of the king” would be <i>rēgis</i>. This word ends in <b>-ī</b>.", eliminates: "gen" },
            { say: "<i>Dat</i> has one giver: <i>Fīlius</i>.", eliminates: "nom" }
          ],
          why: "Find the declension first: <i>rēx, rēgis</i> is third, and <b>rēgī</b> is its dative, “to the king”. In <i>amīcī</i>, second declension, <b>-ī</b> is “of” here." },
        { id: "c7-three-5", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Agricolae", "nom", "agricola"), SUB(), T(n("rēge", "abl", "rēx", { tag: "after sub" })), A(n("bonō", "abl", "bonus"), "rēge"), P(v("valent", "valeō", "(they) are strong"), ".")],
          translation: "Farmers are strong <b>under a good king</b>.",
          options: jobs(["abl", "voc", "dat", "nom"]), answer: "abl",
          whyNot: {
            voc: "Nobody is spoken to: no <i>Ō</i> and no comma. A king you call is <i>rēx</i>, like the subject.",
            dat: "“To the king” would be <i>rēgī</i>, with <b>-ī</b>. Here <i>sub</i>, “under”, takes the ablative: nobody moves.",
            nom: "The ones who are strong are <i>Agricolae</i>: <i>valent</i> has more than one doer. The king as subject is <i>rēx</i>."
          },
          clues: [
            { say: "Nobody is called here: no <i>Ō</i> and no comma.", eliminates: "voc" },
            { say: "<i>Valent</i> needs more than one doer: <i>Agricolae</i>.", eliminates: "nom" }
          ],
          why: "Look at the word in front: <i>sub</i>, “under”, with nobody moving, takes the ablative. On <i>rēx</i>, that is <b>rēge</b>. On <i>amīcus</i>, <b>-e</b> is the vocative: <i>amīce</i>." },
        { id: "c7-three-6", type: "choice", shuffle: true,
          prompt: "In which word is <b>-is</b> the genitive singular?",
          options: forms(["rēgis", "portīs", "amīcīs", "fīliīs"]), answer: "rēgis",
          whyNot: {
            "portīs": "<i>Portīs</i> ends in a long <b>-īs</b>: “to the gates” or “by, with, from the gates”. A plural.",
            "amīcīs": "<i>Amīcīs</i> has the long <b>-īs</b> too: “to” or “by, with, from” the friends.",
            "fīliīs": "<i>Fīliīs</i> has the long <b>-īs</b> again: “to” or “by, with, from” the sons."
          },
          clues: [
            { say: "Look at the i of <i>portīs</i>: it is long, with a line on top. That is a plural ending.", eliminates: "portīs" },
            { say: "<i>Amīcīs</i> has the long <b>-īs</b> too: more than one friend.", eliminates: "amīcīs" }
          ],
          why: "Look at the i. <b>rēgis</b> is the third declension base <i>rēg-</i> and a short <b>-is</b>: “of the king”, one king. The others have a long <b>-īs</b>: many." },
        { id: "c7-three-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Homō", "nom", "homō")), A(n("bonus", "nom", "bonus"), "homō"), n("amīcōs", "acc", "amīcus"), P(v("iuvat", "iuvō", "helps"), ".")],
          translation: "A good <b>person</b> helps friends.",
          options: jobs(["nom", "dat", "abl", "acc"]), answer: "nom",
          whyNot: {
            dat: "In <i>amīcō</i>, <b>-ō</b> is “to” or “by, with, from”. On <i>homō</i>, <b>-ō</b> is the nominative: “to a person” is <i>hominī</i>.",
            abl: "“By, with, from a person” would be <i>homine</i>. <i>Homō</i> is the first word of its entry: the nominative.",
            acc: "What gets the help is <i>amīcōs</i>, the friends. A person as the object would be <i>hominem</i>."
          },
          clues: [
            { say: "<i>Homō</i> is the first word of the entry <i>homō, hominis</i>: the nominative, not “to”.", eliminates: "dat" },
            { say: "The friends, <i>amīcōs</i>, get the help: they are the object.", eliminates: "acc" }
          ],
          why: "Ask who helps: <b>Homō</b>, the subject, the first word of its entry. On <i>homō</i> and <i>virgō</i>, <b>-ō</b> is nominative; in <i>amīcō</i>, “to” or “by, with, from”." },
        { id: "c7-three-8", type: "choice", shuffle: true,
          prompt: "Which entry is written right?",
          options: forms(["pāx, pācis, f.", "amor, amōris, f.", "labor, labōrī, m.", "mōs, mōrēs, m."]), answer: "pāx, pācis, f.",
          whyNot: {
            "amor, amōris, f.": "<i>Amor</i> is masculine: m. Do not go by <i>uxor</i>, which is feminine though it ends the same way.",
            "labor, labōrī, m.": "<i>Labōrī</i> is the dative, “to work”. The second part of an entry is the genitive: <i>labōris</i>.",
            "mōs, mōrēs, m.": "<i>Mōrēs</i> is the plural, “habits, character”. The second part is the genitive singular: <i>mōris</i>."
          },
          clues: [
            { say: "The second word of an entry is the genitive <b>singular</b>. <i>Mōrēs</i> is a plural.", eliminates: "mōs, mōrēs, m." },
            { say: "In this declension <b>-ī</b> is “to”. The genitive ends in <b>-is</b>.", eliminates: "labor, labōrī, m." }
          ],
          why: "Check each entry’s three parts: nominative, genitive singular, gender. Only <b>pāx, pācis, f.</b> has all three right: the base is <i>pāc-</i>, and <i>pāx</i> is feminine." },
        { id: "c7-three-9", type: "choice", shuffle: true,
          prompt: "<i>Uxor</i> ends like <i>amor</i> and <i>labor</i>. Which phrase means “a good wife”?",
          options: forms(["uxor bona", "uxor bonus", "uxor bonum", "uxor bonī"]), answer: "uxor bona",
          whyNot: {
            "uxor bonus": "<i>Bonus</i> is masculine. <i>Uxor</i> ends like <i>amor</i>, but a wife is feminine.",
            "uxor bonum": "<i>Bonum</i> is neuter, or a masculine object. A wife is feminine.",
            "uxor bonī": "<i>Bonī</i> is masculine: “of a good man” or “good men”. A wife is feminine."
          },
          clues: [
            { say: "Check the entry: <i>uxor, uxōris</i>, <b>f.</b> A wife is feminine.", eliminates: "uxor bonus" },
            { say: "<b>-ī</b> on <i>bonus</i> is masculine: “of a good man” or “good men”.", eliminates: "uxor bonī" }
          ],
          why: "Check the gender in the entry: <i>uxor, uxōris</i>, <b>f.</b> So its partner takes the feminine <b>-a</b>: <b>uxor bona</b>. Partners match in gender, not in the look of the ending." },
        { id: "c7-three-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The people are strong without <u>great</u> kings.” Which form fills the gap?",
          words: [SINE(true), T(A(n("magnīs", "abl", "magnus"), "rēgibus")), n("rēgibus", "abl", "rēx", { tag: "after sine" }), n("populus", "nom", "populus"), P(v("valet", "valeō", "is strong"), ".")],
          translation: "The people are strong without <b>great</b> kings.",
          options: forms(["magnīs", "magnō", "magnōs", "magnī"]), answer: "magnīs",
          whyNot: {
            "magnō": "<i>Magnō</i> is singular: one king, <i>magnō rēge</i>. <i>Rēgibus</i> is more than one.",
            "magnōs": "<i>Magnōs</i> is accusative. After <i>sine</i> comes the ablative.",
            "magnī": "<i>Magnī</i> is “of a great …” or “great …s” as the subject. After <i>sine</i> comes the ablative."
          },
          clues: [
            { say: "After <i>sine</i> comes the ablative: not the object’s <b>-ōs</b>.", eliminates: "magnōs" },
            { say: "<i>Rēgibus</i> is plural: more than one king.", eliminates: "magnō" }
          ],
          why: "Find the noun’s case and number: <i>rēgibus</i>, ablative plural after <i>sine</i>. <i>Magnus</i> has no <b>-ibus</b>: its own ablative plural is <b>magnīs</b>. Partners agree, but do not copy." }
      ]
    },

    /* ============================ FILE 2 ============================ */
    {
      id: "c7-pairs", n: 6, title: "Same Word, Two Jobs",
      blurb: "One form, two sentences: let each sentence decide.",
      briefing: [
        { mood: "think",
          say: "On a class test you may see two sentences that share one word, and a question about each. The word looks the same. Its job does not." },
        { mood: "point", show: "recap",
          say: "<i>Rēgēs</i> can be the subject or the object. So can <i>carmen</i>. The verb’s ending and the other nouns decide." },
        { mood: "search", say: "Five pairs, ten questions. Read each sentence on its own. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "Subject: the verb’s ending fits it." },
          { k: "acc", text: "Direct object: another word does the action." },
          { k: "voc", text: "Direct address: a comma, an order." },
          { k: "dat", text: "Indirect object: who receives?" },
          { k: "abl", text: "By, with, from: after sine, dē or sub." }
        ]
      },
      questions: [
        /* the pair rēgēs: subject, then object */
        { id: "c7-pair-1", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Rēgēs", "nom", "rēx")), n("cīvitātem", "acc", "cīvitās"), P(v("servant", "servō", "(they) save"), ".")],
          translation: "<b>The kings</b> save the state.",
          options: jobs(["nom", "acc", "gen", "voc"]), answer: "nom",
          whyNot: {
            acc: "<i>Rēgēs</i> can be the object too. But <i>servant</i> needs more than one doer, and <i>cīvitātem</i> is the object.",
            gen: "“Of the kings” would be <i>rēgum</i>, with <b>-um</b>. Here the kings own nothing: they do the saving.",
            voc: "Nobody is called: no <i>Ō</i> and no comma. The kings do the saving."
          },
          clues: [
            { say: "<i>Servant</i> ends in <b>-nt</b>: more than one doer. <i>Cīvitātem</i> is one state.", eliminates: "acc" },
            { say: "No <i>Ō</i> and no comma: nobody is being called.", eliminates: "voc" }
          ],
          why: "Ask who saves. <i>Servant</i> ends in <b>-nt</b>: more than one doer. <i>Cīvitātem</i> is one state, so <b>Rēgēs</b> is the subject, nominative plural." },
        { id: "c7-pair-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Cīvitās", "nom", "cīvitās"), T(n("rēgēs", "acc", "rēx")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The state praises <b>the kings</b>.",
          options: jobs(["acc", "nom", "gen", "dat"]), answer: "acc",
          whyNot: {
            nom: "<i>Laudat</i> has one doer, <i>Cīvitās</i>. Kings who did the praising would need <i>laudant</i>.",
            gen: "“Of the kings” would be <i>rēgum</i>. Nobody owns anything here.",
            dat: "Praising is not giving: nobody receives. “To the kings” would be <i>rēgibus</i>."
          },
          clues: [
            { say: "<i>Laudat</i> ends in <b>-t</b>: one doer, <i>Cīvitās</i>.", eliminates: "nom" },
            { say: "“Of the kings” would end in <b>-um</b>: <i>rēgum</i>.", eliminates: "gen" }
          ],
          why: "Ask who praises: <i>laudat</i> has one doer, <i>Cīvitās</i>. So <b>rēgēs</b> is the object, accusative plural. Its <b>-ēs</b> fits the subject too: the verb decides." },
        /* the pair rēgis and rēgī: whose, then to whom */
        { id: "c7-pair-3", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Uxor", "nom", "uxor"), T(n("rēgis", "gen", "rēx")), n("carmina", "acc", "carmen"), P(v("amat", "amō", "loves"), ".")],
          translation: "The <b>king’s</b> wife loves songs.",
          options: jobs(["gen", "dat", "nom", "acc"]), answer: "gen",
          whyNot: {
            dat: "“To the king” would be <i>rēgī</i>, with <b>-ī</b>. Loving is not giving: nobody receives.",
            nom: "<i>Amat</i> has one doer, the wife, <i>Uxor</i>. <i>Rēgis</i> tells whose wife.",
            acc: "What gets the love is <i>carmina</i>, the songs. The king as the object would be <i>rēgem</i>."
          },
          clues: [
            { say: "“To the king” would end in <b>-ī</b>: <i>rēgī</i>.", eliminates: "dat" },
            { say: "<i>Amat</i> has one doer: <i>Uxor</i>, the wife.", eliminates: "nom" }
          ],
          why: "Ask whose wife: the king’s. In the third declension the genitive singular ends in <b>-is</b>: <b>rēgis</b>, “of the king”. “To the king” is <i>rēgī</i>." },
        { id: "c7-pair-4", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Uxor", "nom", "uxor"), T(n("rēgī", "dat", "rēx")), n("carmina", "acc", "carmen"), P(v("dat", "dō", "gives"), ".")],
          translation: "The wife gives songs <b>to the king</b>.",
          options: jobs(["dat", "gen", "nom", "acc"]), answer: "dat",
          whyNot: {
            gen: "“Of the king” would be <i>rēgis</i>, with <b>-is</b>. Here the king receives the songs.",
            nom: "The subject is the giver, <i>Uxor</i>: <i>dat</i> has one doer. The king as the subject would be <i>rēx</i>.",
            acc: "What gets given is <i>carmina</i>, the songs. The king receives them."
          },
          clues: [
            { say: "“Of the king” would end in <b>-is</b>: <i>rēgis</i>.", eliminates: "gen" },
            { say: "The songs, <i>carmina</i>, are what gets given.", eliminates: "acc" }
          ],
          why: "Ask who receives the songs: the king. The one who receives is dative, and on <i>rēx</i> the dative singular ends in <b>-ī</b>: <b>rēgī</b>, “to the king”." },
        /* the pair carmen: subject, then object */
        { id: "c7-pair-5", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Carmen", "nom", "carmen")), n("puellās", "acc", "puella"), P(v("iuvat", "iuvō", "pleases"), ".")],
          translation: "<b>The song</b> pleases the girls.",
          options: jobs(["nom", "acc", "gen", "abl"]), answer: "nom",
          whyNot: {
            acc: "<i>Carmen</i> could be the object: a neuter looks the same. But the girls, <i>puellās</i>, get the pleasing.",
            gen: "“Of the song” would be <i>carminis</i>, with <b>-is</b>. Here the song owns nothing: it does the pleasing.",
            abl: "No <i>sine</i>, <i>dē</i> or <i>sub</i> here. “By, with, from the song” would be <i>carmine</i>."
          },
          clues: [
            { say: "The girls, <i>puellās</i>, end in <b>-ās</b>: they get the pleasing.", eliminates: "acc" },
            { say: "“Of the song” would be <i>carminis</i>, with <b>-is</b>.", eliminates: "gen" }
          ],
          why: "Find the object: <i>puellās</i>, with <b>-ās</b>. So <b>Carmen</b>, “the song”, is the subject: it pleases. A neuter looks the same as subject and object." },
        { id: "c7-pair-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Carmen", "acc", "carmen")), n("puella", "nom", "puella"), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The girl praises <b>the song</b>.",
          options: jobs(["acc", "nom", "gen", "dat"]), answer: "acc",
          whyNot: {
            nom: "The praiser is <i>puella</i>, the girl: <i>laudat</i> has one doer. A neuter looks the same as subject and object.",
            gen: "“Of the song” would be <i>carminis</i>, with <b>-is</b>. Here the song owns nothing: it gets the praise.",
            dat: "Praising is not giving. “To the song” would be <i>carminī</i>."
          },
          clues: [
            { say: "<i>Puella</i>, with its plain <b>-a</b>, does the praising: <i>laudat</i> has one doer.", eliminates: "nom" },
            { say: "Praising is not giving, so nobody receives.", eliminates: "dat" }
          ],
          why: "Find the subject: <i>puella</i>, “the girl”. So <b>Carmen</b> is accusative, though it stands first. A neuter looks the same as subject and object." },
        /* the pair virginēs: spoken to, then subject */
        { id: "c7-pair-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [P(T(n("Virginēs", "voc", "virgō")), ","), n("rēgīnam", "acc", "rēgīna"), P(v("vocāte", "vocō", "call! (to more than one)"), "!")],
          translation: "<b>Maidens</b>, call the queen!",
          options: jobs(["voc", "nom", "acc", "gen"]), answer: "voc",
          whyNot: {
            nom: "<i>Vocāte</i> is an order, “call!”, given to the maidens. They are spoken to: that is direct address.",
            acc: "<i>Virginēs</i> can look like an object. But the one who gets called is the queen, <i>rēgīnam</i>.",
            gen: "“Of the maidens” would be <i>virginum</i>, with <b>-um</b>."
          },
          clues: [
            { say: "<i>Vocāte</i> is an order, “call!”. It speaks to the maidens.", eliminates: "nom" },
            { say: "The queen, <i>rēgīnam</i>, is the one called.", eliminates: "acc" }
          ],
          why: "Look for a comma and an order: <i>vocāte</i>, “call!”, speaks to the maidens. So <b>Virginēs</b> is vocative, the same form as the nominative." },
        { id: "c7-pair-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Virginēs", "nom", "virgō")), n("rēgīnam", "acc", "rēgīna"), P(v("vocant", "vocō", "(they) call"), ".")],
          translation: "<b>The maidens</b> call the queen.",
          options: jobs(["nom", "voc", "acc", "gen"]), answer: "nom",
          whyNot: {
            voc: "No comma and no order here: <i>vocant</i> tells what the maidens do.",
            acc: "<i>Virginēs</i> can look like an object. But the one who gets called is the queen, <i>rēgīnam</i>.",
            gen: "“Of the maidens” would be <i>virginum</i>, with <b>-um</b>. Here the maidens do the calling."
          },
          clues: [
            { say: "No comma, no <i>Ō</i>, no order: nobody is spoken to.", eliminates: "voc" },
            { say: "The queen, <i>rēgīnam</i>, gets the call.", eliminates: "acc" }
          ],
          why: "Ask who calls. <i>Vocant</i> ends in <b>-nt</b>: more than one doer. With no comma and no order, <b>Virginēs</b> is the subject, nominative plural." },
        /* the pair hominibus: to whom, then after dē */
        { id: "c7-pair-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), T(n("hominibus", "dat", "homō")), n("pecūniam", "acc", "pecūnia"), P(v("dat", "dō", "gives"), ".")],
          translation: "The queen gives money <b>to the people</b>.",
          options: jobs(["dat", "abl", "gen", "acc"]), answer: "dat",
          whyNot: {
            abl: "<b>-ibus</b> can be ablative too. But no <i>sine</i>, <i>dē</i> or <i>sub</i> comes first, and <i>dat</i> needs a receiver.",
            gen: "“Of the people” would be <i>hominum</i>, with <b>-um</b>. Here the people receive the money.",
            acc: "What gets given is the money, <i>pecūniam</i>. People as the object would be <i>hominēs</i>."
          },
          clues: [
            { say: "<i>Dat</i> is a giving verb, and no <i>sine</i>, <i>dē</i> or <i>sub</i> comes first.", eliminates: "abl" },
            { say: "The money, <i>pecūniam</i>, is what gets given.", eliminates: "acc" }
          ],
          why: "Look at the verb: <i>dat</i> gives, so someone receives. <b>-ibus</b> is dative or ablative; here no <i>sine</i>, <i>dē</i> or <i>sub</i> comes first, so <b>hominibus</b> is dative." },
        { id: "c7-pair-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Rēx", "nom", "rēx"), DE(), T(n("hominibus", "abl", "homō", { tag: "after dē" })), P(v("cōgitat", "cōgitō", "thinks"), ".")],
          translation: "The king is thinking <b>about the people</b>.",
          options: jobs(["abl", "dat", "acc", "nom"]), answer: "abl",
          whyNot: {
            dat: "<b>-ibus</b> can be dative too. But <i>dē</i> comes first, and <i>dē</i> takes the ablative.",
            acc: "People as the object would be <i>hominēs</i>. After <i>dē</i>, “about”, comes the ablative.",
            nom: "The thinker is <i>Rēx</i>: <i>cōgitat</i> has one doer. People as the subject would be <i>hominēs</i>."
          },
          clues: [
            { say: "<i>Dē</i>, “about”, comes first. It takes the ablative.", eliminates: "dat" },
            { say: "<i>Cōgitat</i> has one doer: <i>Rēx</i>.", eliminates: "nom" }
          ],
          why: "Look at the word in front: <i>dē</i>, “about”, takes the ablative. So <b>hominibus</b> is ablative plural, “about the people”. The same <b>-ibus</b> can be “to”." }
      ]
    },

    /* ============================ FILE 3 ============================ */
    {
      id: "c7-test", n: 7, title: "Mock Test: Chapters 5 to 7",
      /* (2.13) a test paper: the casebook lists it under Tests */
      group: "test",
      blurb: "A class paper on chapters 5 to 7: verbs, words and two sentences.",
      /* the points of each question in order, as the class's paper scores its three parts */
      marks: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2],
      briefing: [
        { mood: "wave",
          say: "Time for a mock test, just like a class paper. It covers chapters 5 to 7." },
        { mood: "point",
          say: "<b>Part 1</b>: verbs in three tenses. <b>Part 2</b>: chapter 7’s words: their entries, forms and meanings." },
        { mood: "think",
          say: "<b>Part 3</b>: two sentences that share the word <i>rēgēs</i>. Subject or object? Each sentence decides." },
        { mood: "point", show: "recap",
          say: "Parts 1 and 2 earn 1 point a question, and Part 3 earns 2. A question earns its points when your first answer is right. The paper has 20 points in all." },
        { mood: "proud", say: "Read each sentence whole before you answer. Good luck, detective!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "Subject: who does it?" },
          { k: "gen", text: "Possession: whose is it?" },
          { k: "dat", text: "Indirect object: who receives it?" },
          { k: "acc", text: "Direct object: what gets the action?" },
          { k: "abl", text: "By, with or from what? Some tests say it modifies adverbially." },
          { k: "voc", text: "Direct address: who is being talked to? Some tests say direct speech." }
        ]
      },
      questions: [
        /* part 1: verbs (five questions, 1 point each) */
        { id: "c7-test-1", type: "choice", shuffle: true,
          prompt: "Which form means “they <b>will warn</b>”?",
          options: forms(["monēbunt", "monēbant", "monent", "monēbit"]), answer: "monēbunt",
          whyNot: {
            "monēbant": "<i>Monēbant</i> has <b>-bā-</b>: the imperfect, “they were warning”.",
            "monent": "<i>Monent</i> has no tense sign: the present, “they warn”. “Will” asks for the future.",
            "monēbit": "<i>Monēbit</i> ends in <b>-t</b>: “he / she / it will warn”, one person. “They” takes <b>-nt</b>."
          },
          clues: [
            { say: "Here “will” is the future: <b>-bi-</b> or <b>-bunt</b>, not the imperfect’s <b>-bā-</b>.", eliminates: "monēbant" },
            { say: "“They” ends in <b>-nt</b>.", eliminates: "monēbit" }
          ],
          why: "Find the sign, then the person. In verbs like <i>moneō</i>, “will” is the future: <b>-bi-</b>, and <b>-bunt</b> for “they”. So <b>monēbunt</b>, “they will warn”." },
        { id: "c7-test-2", type: "choice", shuffle: true,
          prompt: "Put <i>vocat</i> into the <b>imperfect</b>. Keep the person.",
          options: forms(["vocābat", "vocābit", "vocābant", "vocat"]), answer: "vocābat",
          whyNot: {
            "vocābit": "<i>Vocābit</i> has <b>-bi-</b>: the future, “he / she / it will call”.",
            "vocābant": "<i>Vocābant</i> ends in <b>-nt</b>: “they were calling”. <i>Vocat</i> has one doer, so the person changed.",
            "vocat": "<i>Vocat</i> is still the present: it has no <b>-bā-</b>, the imperfect’s sign."
          },
          clues: [
            { say: "The imperfect’s sign is <b>-bā-</b>, not the future’s <b>-bi-</b>.", eliminates: "vocābit" },
            { say: "Keep the person: <i>vocat</i> ends in <b>-t</b>, one person.", eliminates: "vocābant" }
          ],
          why: "Keep the person, change the tense: <i>vocā-</i>, the imperfect’s sign <b>-bā-</b>, and the <b>-t</b> of <i>vocat</i>. So <b>vocābat</b>, “he / she / it was calling”." },
        { id: "c7-test-3", type: "choice", shuffle: true,
          prompt: "What does <i>poterant</i> mean?",
          options: meanings([["impf.3p", "they could / were able"], ["fut.3p", "they will be able"], ["pres.3p", "they can / are able"], ["impf.3s", "he / she / it could"]]), answer: "impf.3p",
          whyNot: {
            "fut.3p": "“They will be able” would be <i>poterunt</i>, with a u, like <i>erunt</i>. <i>Poterant</i> has <i>erant</i>, with an a.",
            "pres.3p": "“They can” would be <i>possunt</i>, with <i>sunt</i>. <i>Poterant</i> has <i>erant</i>, “they were”.",
            "impf.3s": "“He / she / it could” would be <i>poterat</i>, with <b>-t</b>."
          },
          clues: [
            { say: "Cover <b>pot-</b>: <i>erant</i> is left, with an a.", eliminates: "fut.3p" },
            { say: "<b>-nt</b> means “they”.", eliminates: "impf.3s" }
          ],
          why: "Cover <i>pot-</i> and read the rest: <i>erant</i>, “they were”, the imperfect of <i>sum</i>. So <b>poterant</b> is the imperfect too: “they could” or “they were able”." },
        { id: "c7-test-4", type: "choice", shuffle: true,
          prompt: "Which form means “we <b>used to dare</b>”?",
          options: forms(["audēbāmus", "audēbimus", "audēmus", "audēbātis"]), answer: "audēbāmus",
          whyNot: {
            "audēbimus": "<i>Audēbimus</i> has <b>-bi-</b>: the future, “we will dare”.",
            "audēmus": "<i>Audēmus</i> has no tense sign: the present, “we dare”. “Used to” asks for the imperfect’s <b>-bā-</b>.",
            "audēbātis": "<i>Audēbātis</i> ends in <b>-tis</b>: “you (pl.) used to dare”. “We” takes <b>-mus</b>."
          },
          clues: [
            { say: "“Used to” is the imperfect: <b>-bā-</b>.", eliminates: "audēbimus" },
            { say: "“We” ends in <b>-mus</b>.", eliminates: "audēbātis" }
          ],
          why: "Find the sign, then the person: <i>audē-</i>, the imperfect’s <b>-bā-</b>, and <b>-mus</b> for “we”. So <b>audēbāmus</b>, “we used to dare”. <i>Audeō</i> goes like <i>moneō</i>." },
        { id: "c7-test-5", type: "choice", shuffle: true, prompt: "What is the highlighted verb?",
          words: [TUM(true), n("rēx", "nom", "rēx"), DE(), n("pāce", "abl", "pāx", { tag: "after dē" }), P(VT("cōgitābat", "cōgitō", "think", "imperfect"), ".")],
          translation: "Then the king <b>was thinking</b> about peace.",
          options: cells([["impf.3s", "he / she / it was thinking"], ["fut.3s", "he / she / it will think"], ["pres.3s", "he / she / it thinks"], ["impf.3p", "they were thinking"]]), answer: "impf.3s",
          whyNot: {
            "fut.3s": "The future would be <i>cōgitābit</i>, with <b>-bi-</b>. This verb has <b>-bā-</b>.",
            "pres.3s": "The present would be <i>cōgitat</i>, with no sign. This verb has <b>-bā-</b>.",
            "impf.3p": "“They were thinking” would be <i>cōgitābant</i>. One king was thinking."
          },
          clues: [
            { say: "<i>Tum</i> means “then, at that time”, and the verb has <b>-bā-</b>.", eliminates: "fut.3s" },
            { say: "<b>-t</b>: one doer, the king.", eliminates: "impf.3p" }
          ],
          why: "Read the sign, then the ending: <b>-bā-</b> marks the imperfect, and a lone <b>-t</b> one doer: 3rd singular, imperfect." },

        /* part 2: chapter 7's words (five questions, 1 point each) */
        { id: "c7-test-6", type: "choice", shuffle: true,
          prompt: "Which is the full dictionary entry of <i>nōmen</i>, “name”?",
          options: forms(["nōmen, nōminis, n.", "nōmen, nōminis, m.", "nōmen, nōminī, n.", "nōmen, nōmina, n."]), answer: "nōmen, nōminis, n.",
          whyNot: {
            "nōmen, nōminis, m.": "<i>Nōmen</i> is neuter, like <i>carmen</i>. Its gender is n., not m.",
            "nōmen, nōminī, n.": "<i>Nōminī</i> is the dative, “to the name”. The second part of an entry is the genitive: <i>nōminis</i>.",
            "nōmen, nōmina, n.": "<i>Nōmina</i> is the plural, “names”. The second part of an entry is the genitive singular: <i>nōminis</i>."
          },
          clues: [
            { say: "A noun in <b>-men</b>, like <i>carmen</i>, is neuter.", eliminates: "nōmen, nōminis, m." },
            { say: "The second part of an entry is the genitive <b>singular</b>, not a plural.", eliminates: "nōmen, nōmina, n." }
          ],
          why: "Check the three parts: nominative, genitive singular, gender. A noun in <b>-men</b>, like <i>carmen</i>, is neuter: <b>nōmen, nōminis, n.</b> The base is <i>nōmin-</i>." },
        { id: "c7-test-7", type: "choice", shuffle: true,
          prompt: "Which verb means “kill”?",
          options: forms(["necō", "audeō", "tolerō", "cēnō"]), answer: "necō",
          whyNot: {
            "audeō": "<i>Audeō, audēre, ausus sum</i> means “dare”.",
            "tolerō": "<i>Tolerō, tolerāre</i> means “bear, endure”.",
            "cēnō": "<i>Cēnō, cēnāre</i> means “dine”."
          },
          clues: [
            { say: "“Dare” is <i>audeō</i>, the other new verb of chapter 7.", eliminates: "audeō" },
            { say: "<i>Tolerō</i> is chapter 6’s verb for “bear”.", eliminates: "tolerō" }
          ],
          why: "<b>necō</b> means “kill”: <i>necō, necāre, necāvī, necātum</i>. It goes like <i>laudō</i>." },
        { id: "c7-test-8", type: "choice", shuffle: true,
          prompt: "Which is “of the good wives”?",
          options: forms(["bonārum uxōrum", "bonum uxōrum", "bonōrum uxōrum", "bonae uxōris"]), answer: "bonārum uxōrum",
          whyNot: {
            "bonum uxōrum": "<i>Bonum</i> copies the <b>-um</b> of <i>uxōrum</i>, but it is not “of”. <i>Bonus</i> says “of the good wives” with <b>-ārum</b>.",
            "bonōrum uxōrum": "<i>Bonōrum</i> is masculine. <i>Uxor</i> ends in -or, but a wife is feminine.",
            "bonae uxōris": "<i>Bonae uxōris</i> is “of the good wife”: one wife."
          },
          clues: [
            { say: "<i>Bonus</i> says “of” in the plural with <b>-ārum</b> or <b>-ōrum</b>, never with <b>-um</b>.", eliminates: "bonum uxōrum" },
            { say: "“Wives” is more than one: not the singular <b>-is</b>.", eliminates: "bonae uxōris" }
          ],
          why: "Find gender, number, case: <i>uxōrum</i> is feminine genitive plural. <i>Bonus</i> says that with its own <b>-ārum</b>: <b>bonārum uxōrum</b>. Partners agree, but do not copy." },
        { id: "c7-test-9", type: "choice", shuffle: true,
          prompt: "Which word means “wife”?",
          options: forms(["uxor, uxōris, f.", "virgō, virginis, f.", "rēgīna, rēgīnae, f.", "amor, amōris, m."]), answer: "uxor, uxōris, f.",
          whyNot: {
            "virgō, virginis, f.": "<i>Virgō, virginis</i> means “maiden”.",
            "rēgīna, rēgīnae, f.": "<i>Rēgīna, rēgīnae</i> means “queen”.",
            "amor, amōris, m.": "<i>Amor, amōris</i> means “love”. It ends in -or, but it is masculine, and a feeling."
          },
          clues: [
            { say: "<i>Rēgīna</i> is a queen: a word of the first declension.", eliminates: "rēgīna, rēgīnae, f." },
            { say: "<i>Amor</i> is a feeling, “love”, and it is masculine.", eliminates: "amor, amōris, m." }
          ],
          why: "<b>uxor, uxōris, f.</b>: “wife”. It ends in -or like <i>amor</i>, but it is feminine." },
        { id: "c7-test-10", type: "choice", shuffle: true,
          prompt: "Which are the principal parts of <i>audeō</i>, “dare”?",
          options: forms(["audeō, audēre, ausus sum", "audeō, audēre, audēbam", "audeō, audēs, audet", "audēre, audeō, ausus sum"]), answer: "audeō, audēre, ausus sum",
          whyNot: {
            "audeō, audēre, audēbam": "<i>Audēbam</i> is the imperfect, “I was daring”. The third part of this entry is <i>ausus sum</i>: learn it by heart.",
            "audeō, audēs, audet": "Those are “I dare”, “you (sg.) dare” and “he / she / it dares”: the present, not the principal parts.",
            "audēre, audeō, ausus sum": "The parts are out of order. First comes “I dare”, <i>audeō</i>, then the infinitive, <i>audēre</i>."
          },
          clues: [
            { say: "An entry starts with “I dare”, not with the infinitive “to dare”.", eliminates: "audēre, audeō, ausus sum" },
            { say: "Principal parts are not the persons of one tense: <i>audēs</i> is “you (sg.) dare”.", eliminates: "audeō, audēs, audet" }
          ],
          why: "In order: <b>audeō, audēre, ausus sum</b>. <i>Audeō</i> has three parts, not four." },

        /* part 3: two sentences that share rēgēs (five questions, 2 points each)
           A. Rēgēs carmen virginum laudābunt.          B. Rēgīna bona rēgēs monēbat. */
        { id: "c7-test-11", type: "choice", shuffle: true,
          prompt: "Sentence A: which case is <i>Rēgēs</i>?",
          words: sentenceA(0),
          translation: "<b>The kings</b> will praise the maidens’ song.",
          options: casesPl(["nom", "acc", "gen", "voc"]), answer: "nom",
          whyNot: {
            acc: "<i>Rēgēs</i> can be accusative too. But <i>laudābunt</i> needs more than one doer, and <i>carmen</i> is one song.",
            gen: "“Of the kings” would be <i>rēgum</i>, with <b>-um</b>.",
            voc: "Nobody is called: no <i>Ō</i> and no comma."
          },
          clues: [
            { say: "<i>Laudābunt</i> ends in <b>-nt</b>: more than one doer. <i>Carmen</i> is one song.", eliminates: "acc" },
            { say: "No <i>Ō</i> and no comma: nobody is being called.", eliminates: "voc" }
          ],
          why: "Ask who will praise. <i>Laudābunt</i> ends in <b>-nt</b>: more than one doer, and <i>carmen</i> is one. So <b>Rēgēs</b> is nominative plural, the subject." },
        { id: "c7-test-12", type: "choice", shuffle: true,
          prompt: "Sentence B: which case is <i>rēgēs</i>?",
          words: sentenceB(2),
          translation: "The good queen was warning <b>the kings</b>.",
          options: casesPl(["acc", "nom", "gen", "dat"]), answer: "acc",
          whyNot: {
            nom: "<i>Monēbat</i> has one doer, <i>Rēgīna</i>. So the kings are not the subject here.",
            gen: "“Of the kings” would be <i>rēgum</i>, with <b>-um</b>. Nobody owns anything here.",
            dat: "“To the kings” would be <i>rēgibus</i>, with <b>-ibus</b>."
          },
          clues: [
            { say: "<i>Monēbat</i> ends in <b>-t</b>: one doer, <i>Rēgīna</i>.", eliminates: "nom" },
            { say: "“To the kings” would end in <b>-ibus</b>.", eliminates: "dat" }
          ],
          why: "Ask who warns: <i>monēbat</i> has one doer, <i>Rēgīna</i>. So <b>rēgēs</b> gets the warning: accusative plural. Same form as in sentence A: the verb decides." },
        { id: "c7-test-13", type: "sentence", shuffle: true,
          prompt: "Sentence A: what job does <i>carmen</i> do?",
          words: sentenceA(1),
          translation: "The kings will praise the maidens’ <b>song</b>.",
          options: jobs(["acc", "nom", "gen", "dat"]), answer: "acc",
          whyNot: {
            nom: "<i>Laudābunt</i> needs more than one doer, and <i>carmen</i> is one song. The kings do the praising.",
            gen: "“Of the song” would be <i>carminis</i>. The owners here are the maidens, <i>virginum</i>.",
            dat: "Praising is not giving: nobody receives. “To the song” would be <i>carminī</i>."
          },
          clues: [
            { say: "<i>Laudābunt</i> ends in <b>-nt</b>: more than one doer. <i>Carmen</i> is one.", eliminates: "nom" },
            { say: "Praising is not giving, so nobody receives.", eliminates: "dat" }
          ],
          why: "Find the subject: <i>laudābunt</i> needs more than one doer, <i>Rēgēs</i>. <b>Carmen</b>, a neuter, looks the same as subject and object: here it is the object." },
        { id: "c7-test-14", type: "sentence", shuffle: true,
          prompt: "Sentence A: what job does <i>virginum</i> do?",
          words: sentenceA(2),
          translation: "The kings will praise <b>the maidens’</b> song.",
          options: jobs(["gen", "acc", "nom", "dat"]), answer: "gen",
          whyNot: {
            acc: "In <i>amīcum</i>, <b>-um</b> is an object. In the third declension, <b>-um</b> is “of the …s”: <i>virginum</i>.",
            nom: "The doers are <i>Rēgēs</i>. Maidens as the subject would be <i>virginēs</i>.",
            dat: "“To the maidens” would be <i>virginibus</i>. Praising is not giving: nobody receives."
          },
          clues: [
            { say: "The song, <i>carmen</i>, gets the praise. That job is taken.", eliminates: "acc" },
            { say: "The doers are <i>Rēgēs</i>: that job is taken too.", eliminates: "nom" }
          ],
          why: "Read the declension first: <i>virgō, virginis</i> is third, where <b>-um</b> is the genitive plural. So <b>virginum</b>, “of the maidens”, tells whose song." },
        { id: "c7-test-15", type: "choice", shuffle: true,
          prompt: "Sentence B: what is the highlighted verb?",
          words: sentenceB(3),
          translation: "The good queen <b>was warning</b> the kings.",
          options: cells([["impf.3s", "he / she / it was warning"], ["fut.3s", "he / she / it will warn"], ["pres.3s", "he / she / it warns"], ["impf.3p", "they were warning"]]), answer: "impf.3s",
          whyNot: {
            "fut.3s": "The future would be <i>monēbit</i>, with <b>-bi-</b>. This verb has <b>-bā-</b>, the imperfect’s sign.",
            "pres.3s": "The present would be <i>monet</i>, with no sign. This verb has <b>-bā-</b>, the imperfect’s sign.",
            "impf.3p": "“They were warning” would be <i>monēbant</i>. One queen was warning."
          },
          clues: [
            { say: "The sign <b>-bā-</b> marks the imperfect, not the future’s <b>-bi-</b>.", eliminates: "fut.3s" },
            { say: "<b>-t</b>: one doer, the queen.", eliminates: "impf.3p" }
          ],
          why: "Read the sign, then the ending: <b>-bā-</b> is the imperfect, a lone <b>-t</b> one doer. <b>monēbat</b>: 3rd singular, imperfect, “was warning”." }
      ]
    }
  ];

  /* ------------------------------------------------------------------ export */
  (root.CD_MORE = root.CD_MORE || {})["7b"] = {
    chapter: 7,
    grade: 6,
    /* the entries the word list of chapter 7 lacks; the game joins them to that list, group by group */
    wordList: {
      groups: [
        { title: "Older verbs (principal parts)", items: [
          { la: "cōgitō, cōgitāre, cōgitāvī, cōgitātum", en: "to think, to ponder, to consider, to plan" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "tolerō, tolerāre, tolerāvī, tolerātum", en: "to bear, to endure" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "pecūnia, pecūniae", note: "f.", en: "money" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "animus, animī", note: "m.", en: "soul, spirit, mind" },
          { la: "oculus, oculī", note: "m.", en: "eye" }
        ] },
        { title: "Older little words", items: [
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "tum", en: "then, at that time" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
