/*!
 * Case Detective: the case files of Wheelock's chapter 4 (6th grade, Latin IA), unit "4".
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["4"] and has no other effect. The game loads it when a
 * player's casebook opens chapter 4 (js/courses.js lists it: { chapter: 4, grade: 6, src: "js/units/ch04.js" }).
 *
 * Strings named say / right / wrong / why / prompt / translation / hook / en (of the word list) / title (of
 * the unit and of a word-list group), and the texts in whyNot, may contain the inline tags <b>, <i> and <u>
 * only. Everything else is plain text: file titles and blurbs, the method, recap items, option labels and
 * subs, choices, a word's g and tag, a word-list note.
 *
 * Shape: the unit shape of js/units/ch03.js and ch22.js. Everything not listed there is as in CD_DATA (js/data.js):
 *
 * CD_UNITS["4"] = {
 *   chapter: 4, grade: 6, title, bookTitle,
 *   jobs:     { pred: { key, name, abbr, question, job, tag, hook, of: "nom" } },   // the predicate nominative
 *   method:   [{ title, text }] x3,
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c4-sum     1  the six forms of sum and esse; the subject that agrees with them; est against sunt; sum's
 *                   four principal parts (asked once); then the predicate nominative
 *     c4-neuter  2  the neuters of the second declension (dōnum, cōnsilium): nominative = accusative; the
 *                   plural -a against the -a and -ā of the first declension; with a training case on dōna
 *     c4-pred    3  the predicate nominative and the predicate adjective (job "pred") against the direct object
 *     c4-agree   4  -us, -a, -um in three genders, with the neuters; describing words used as nouns (bonī,
 *                   malī, bona, multa)
 *   ]
 * }
 * No charts here: the Notebook's charts of chapter 4 (dōnum and cōnsilium; magnus, magna, magnum in three
 * genders; the present of sum) are drawn by the game. A briefing line may point there (point: "notebook"; (2.8)
 * with chart: the id of the chart it speaks of in js/charts-cd.js, so that the Notebook opens at it); no
 * beat has show: "chart". The "Every noun" file (c4-nouns) and the "Every verb" file (c4-verbs) are made by the
 * game, after these.
 *
 * Words: chapters 1 to 4 of the vocabulary file only. Every lemma is a headword of that file letter for letter,
 * and every word-list entry is its full dictionary entry. Verbs: the present tense only (no imperfect, no
 * future); of sum only the present and esse (sum's third and fourth principal parts are named once, in c4-sum-4,
 * as parts of its dictionary entry). magistra has the lemma magister (one entry of the vocabulary file).
 *
 * Option keys. A Latin card's key is its form (latin: true). A card that gives the English of a form of sum has
 * the key of its cell: "pres.2p" is the present, 2nd person plural (the cell keys of js/verbdrill.js). A job card
 * has the key of a case or of the job "pred".
 *
 * A verb that is itself the gap (VT below) has as its meaning g the dictionary meaning only (“be”), so a tap on
 * it never tells the person; its tag, shown after the answer, names the person and number.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js. Tags: "describes X" (a describing word and its noun),
 * "says what X is" (a predicate nominative or adjective and its subject), "adjective" (the predicate adjective
 * of c4-pred-4: after the answer its label reads "Predicate nominative" with "adjective" under it), "after in",
 * "after sine", and the person of a verb that is the gap.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* the meaning of each noun, pronoun and describing word: shown when a word is tapped, so it never tells the case */
  var LEX = {
    "ager": "field, farm", "agricola": "farmer", "amīcus": "friend", "cōnsilium": "plan, advice", "cūra": "care, worry",
    "dōnum": "gift", "fēmina": "woman", "fīlia": "daughter", "fīlius": "son", "magister": "teacher", "nauta": "sailor",
    "ōtium": "leisure", "perīculum": "danger", "poēta": "poet", "puella": "girl", "puer": "boy",
    "remedium": "cure, remedy", "sapientia": "wisdom", "vīta": "life",
    "mē": "me",
    "bonus": "good, kind", "hūmānus": "human; kind", "magnus": "great, big", "malus": "bad", "meus": "my",
    "multus": "much, many", "parvus": "small", "tuus": "your"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun, pronoun or describing word */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** the form of sum that is the gap: its dictionary meaning only, and its person as the tag after the answer */
  function VT(form, person) { return { w: form, r: "verb", lemma: "sum", g: "be", t: true, tag: person }; }
  /** a word without a case of its own to find (an adverb, a preposition, "not") */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }
  /** a describing word: its label names the noun it goes with */
  function A(word, noun) { word.tag = "describes " + noun; return word; }
  /** a predicate nominative or adjective: its label names the subject */
  function PR(word, subject, verb) { word.tag = "says what " + subject + " " + (verb || "is"); return word; }
  function IN() { return { w: "in", r: null, lemma: "in", g: "in, on" }; }
  function SINE(capital) { return { w: capital ? "Sine" : "sine", r: null, lemma: "sine", g: "without" }; }
  function NON() { return x("nōn", "nōn", "not"); }

  /* ------------------------------------------------------------------- jobs */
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
  /* the same, with the predicate card named for a describing word */
  function adjJobs(keys) { return jobs(keys).map(function (o) { return o.k === "pred" ? { k: "pred", label: "Predicate adjective", sub: "Nominative" } : o; }); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /** cards that give the English of a form of sum; list: [[cell, English], ...] */
  function meanings(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  /* the three -ae suspects of chapter 2 (data.js) */
  function aeSuspects() {
    return [
      { k: "gen", label: "Genitive singular", sub: "Whose is it?" },
      { k: "dat", label: "Dative singular", sub: "Who receives it?" },
      { k: "nom", label: "Nominative plural", sub: "Who does it? (more than one)" }
    ];
  }
  /* the suspects of a neuter plural in -a: two true readings, and the look-alike of the first declension */
  function aSuspects() {
    return [
      { k: "nom", label: "Nominative plural", sub: "the gifts (subject)" },
      { k: "acc", label: "Accusative plural", sub: "the gifts (direct object)" },
      { k: "abl", label: "Ablative singular", sub: "like puellā: by, with, from" }
    ];
  }
  var JOB_PROMPT = "What job does the highlighted word do?";
  var GAP_PROMPT = " Which form fills the gap?";

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c4-sum", n: 1, title: "I Am, You Are",
      blurb: "sum, es, est: six forms of “to be”, and who is who.",
      briefing: [
        { mood: "wave",
          say: "New chapter, new verb! <i>Sum</i> means “I am”. You will meet it in almost every Latin sentence, but it does not go like <i>laudō</i> or <i>moneō</i>." },
        { mood: "point", point: "notebook",
          say: "Here are its six forms: <i>sum</i>, <i>es</i>, <i>est</i>, <i>sumus</i>, <i>estis</i>, <i>sunt</i>. “To be” is <i>esse</i>. The chart is in your <b>Notebook</b>." },
        { mood: "think",
          say: "The endings are old friends: <b>-s</b> is “you (sg.)”, <b>-t</b> is “he / she / it”, <b>-mus</b> is “we”, <b>-tis</b> is “you (pl.)” and <b>-nt</b> is “they”. Only “I” is different: <b>-m</b>, not <b>-ō</b>." },
        { mood: "point", show: "recap",
          say: "Watch <i>est</i> and <i>sunt</i>: one subject, or more than one? And the word that says what the subject <b>is</b> stays nominative too: <i>Vir est agricola</i>, “The man is a farmer.”" },
        { mood: "search", say: "Let’s find out who is who. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "Subject: who is it about? The ending of sum matches it: est for one, sunt for more." },
          { k: "pred", text: "Predicate nominative: what the subject is. It comes with sum, in the nominative too." }
        ]
      },
      questions: [
        { id: "c4-sum-1", type: "choice", shuffle: true,
          prompt: "How do you say “we are”?",
          options: forms(["sumus", "estis", "sunt", "sum"]), answer: "sumus",
          whyNot: {
            "estis": "<i>Estis</i> is “you (pl.) are”. Its <b>-tis</b> is the ending of <i>laudātis</i>.",
            "sunt": "<i>Sunt</i> is “they are”. Its <b>-nt</b> is the ending of <i>laudant</i>.",
            "sum": "<i>Sum</i> is “I am”: one person, with <b>-m</b>."
          },
          clues: [
            { say: "“They” ends in <b>-nt</b>, as in <i>laudant</i>. “We” does not.", eliminates: "sunt" },
            { say: "<b>-tis</b> is “you (pl.)”, as in <i>laudātis</i>.", eliminates: "estis" }
          ],
          why: "<b>sumus</b>, “we are”. Its <b>-mus</b> is the “we” of <i>laudāmus</i> and <i>monēmus</i>." },
        { id: "c4-sum-2", type: "choice", shuffle: true,
          prompt: "What does <i>estis</i> mean?",
          options: meanings([["pres.2p", "you (pl.) are"], ["pres.2s", "you (sg.) are"], ["pres.3s", "he / she / it is"], ["pres.3p", "they are"]]), answer: "pres.2p",
          whyNot: {
            "pres.2s": "“You (sg.) are” is <i>es</i>, with <b>-s</b> alone. <b>-tis</b> is the plural.",
            "pres.3s": "“He / she / it is” is <i>est</i>. <i>Estis</i> ends in <b>-tis</b>: more than one.",
            "pres.3p": "“They are” is <i>sunt</i>, with <b>-nt</b>."
          },
          clues: [
            { say: "“You (sg.) are” is just <i>es</i>. <i>Estis</i> has a longer ending.", eliminates: "pres.2s" },
            { say: "“They” would end in <b>-nt</b>, as in <i>sunt</i>.", eliminates: "pres.3p" }
          ],
          why: "<b>estis</b> is “you (pl.) are”: you are talking to more than one person. Its <b>-tis</b> is the ending of <i>laudātis</i>." },
        { id: "c4-sum-3", type: "choice", shuffle: true,
          prompt: "Which form means “to be”?",
          options: forms(["esse", "est", "es", "sunt"]), answer: "esse",
          whyNot: {
            "est": "<i>Est</i> is “he / she / it is”. Its <b>-t</b> names a person.",
            "es": "<i>Es</i> is “you (sg.) are”, said to one person.",
            "sunt": "<i>Sunt</i> is “they are”. Its <b>-nt</b> names a person: they."
          },
          clues: [
            { say: "<b>-t</b> means “he / she / it”: a person. “To be” names no one.", eliminates: "est" },
            { say: "<b>-nt</b> means “they”.", eliminates: "sunt" }
          ],
          why: "<b>esse</b> is the infinitive, “to be”, like <i>laudāre</i>, “to praise”. It is the second part of the dictionary entry." },
        { id: "c4-sum-4", type: "choice", shuffle: true,
          prompt: "Which one is the full dictionary entry of <i>sum</i>?",
          options: forms(["sum, esse, fuī, futūrum", "sum, es, est, sumus", "sum, est, sunt, esse", "esse, sum, fuī, futūrum"]), answer: "sum, esse, fuī, futūrum",
          whyNot: {
            "sum, es, est, sumus": "These are present forms, not <b>principal parts</b>.",
            "sum, est, sunt, esse": "<i>Est</i> and <i>sunt</i> are present forms.",
            "esse, sum, fuī, futūrum": "An entry starts with “I am”: <i>sum</i>."
          },
          clues: [
            { say: "A dictionary entry starts with “I”, like <i>laudō, laudāre</i>.", eliminates: "esse, sum, fuī, futūrum" },
            { say: "The second part is always the infinitive: <i>laudāre</i>, <i>monēre</i>, <i>esse</i>.", eliminates: "sum, es, est, sumus" }
          ],
          why: "First “I am”, then “to be”." },
        { id: "c4-sum-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors <u>are</u> in the field.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), IN(), n("agrō", "abl", "ager", { tag: "after in" }), P(VT("sunt", "3rd person plural"), ".")],
          translation: "The sailors <b>are</b> in the field.",
          options: forms(["sunt", "est", "sumus", "estis"]), answer: "sunt",
          whyNot: {
            "est": "<i>Est</i> is “is”: one subject. <i>Nautae</i> is more than one sailor.",
            "sumus": "<i>Sumus</i> is “we are”. The sailors are “they”.",
            "estis": "<i>Estis</i> is “you (pl.) are”. We talk about the sailors, not to them."
          },
          clues: [
            { say: "<i>Nautae</i> here is more than one sailor: a plural subject.", eliminates: "est" },
            { say: "The sailors are “they”. “We” would end in <b>-mus</b>.", eliminates: "sumus" }
          ],
          why: "The sailors are “they”, so the verb is <b>sunt</b>, “they are”: <b>-nt</b> for more than one." },
        { id: "c4-sum-6", type: "choice", shuffle: true, gap: true,
          prompt: "“Friend, <u>you (sg.) are</u> good.”" + GAP_PROMPT,
          words: [P(n("Amīce", "voc", "amīcus"), ","), PR(n("bonus", "pred", "bonus"), "amīcus"), P(VT("es", "2nd person singular"), ".")],
          translation: "Friend, <b>you (sg.) are</b> good.",
          options: forms(["es", "est", "estis", "sum"]), answer: "es",
          whyNot: {
            "est": "<i>Est</i> is “he / she / it is”. Here you talk <b>to</b> your friend.",
            "estis": "<i>Estis</i> is “you (pl.) are”. <i>Amīce</i> is one friend.",
            "sum": "<i>Sum</i> is “I am”. It is the friend who is good."
          },
          clues: [
            { say: "<i>Amīce</i>, with its comma, calls <b>one</b> friend. Not the plural <b>-tis</b>.", eliminates: "estis" },
            { say: "You talk to the friend, so not “he”: not <b>-t</b>.", eliminates: "est" }
          ],
          why: "One friend: <b>es</b>, “you (sg.) are”. <i>Bonus</i> says what he is." },
        { id: "c4-sum-7", type: "sentence", shuffle: false,
          prompt: "What is the highlighted <b>-ae</b> word doing?",
          words: [T(n("Fīliae", "nom", "fīlia")), A(n("meae", "nom", "meus"), "fīliae"), IN(), n("agrō", "abl", "ager", { tag: "after in" }), P(v("sunt", "sum", "(they) are"), ".")],
          translation: "<b>My daughters</b> are in the field.",
          options: aeSuspects(), answer: "nom",
          whyNot: {
            gen: "Then <i>sunt</i> would have no subject.",
            dat: "Nobody gives anything here."
          },
          clues: [
            { say: "<i>Sunt</i> is not a giving verb, so nobody receives anything.", eliminates: "dat" },
            { say: "<i>Sunt</i> means “they are”. Who are they? Look for a plural subject." }
          ],
          why: "<b>Fīliae</b> is the plural subject of <i>sunt</i>." },
        { id: "c4-sum-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet <u>is</u> a friend of the sailors.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), PR(n("amīcus", "pred", "amīcus"), "poēta"), n("nautārum", "gen", "nauta"), P(VT("est", "3rd person singular"), ".")],
          translation: "The poet <b>is</b> a friend of the sailors.",
          options: forms(["est", "sunt", "es", "sumus"]), answer: "est",
          whyNot: {
            "sunt": "<i>Sunt</i> is “they are”, but the subject is one poet.",
            "es": "<i>Es</i> is “you (sg.) are”. We talk about the poet, not to him.",
            "sumus": "<i>Sumus</i> is “we are”. The poet is “he”."
          },
          clues: [
            { say: "<i>Poēta</i> is one poet. <i>Nautārum</i> means “of the sailors”: it is not the subject.", eliminates: "sunt" },
            { say: "We talk about the poet, not to him. Not <b>-s</b>.", eliminates: "es" }
          ],
          why: "One poet, “he”: <b>est</b>. <i>Nautārum</i>, a genitive, is not the subject." },
        { id: "c4-sum-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Fīlius", "nom", "fīlius"), A(n("meus", "nom", "meus"), "fīlius"), v("est", "sum", "is"), T(P(PR(n("agricola", "pred", "agricola"), "fīlius"), "."))],
          translation: "My son is <b>a farmer</b>.",
          options: jobs(["pred", "nom", "acc", "gen"]), answer: "pred",
          whyNot: {
            nom: "The subject is <i>Fīlius</i>, my son.",
            acc: "<i>Est</i> takes no direct object.",
            gen: "“Of the farmer” is <i>agricolae</i>."
          },
          clues: [
            { say: "<i>Est</i>, “is”, takes no direct object, and <i>agricola</i> has no <b>-am</b>.", eliminates: "acc" },
            { say: "“Of the farmer” would end in <b>-ae</b>.", eliminates: "gen" }
          ],
          why: "My son <b>is</b> a farmer: <b>agricola</b> is the predicate nominative." },
        { id: "c4-sum-10", type: "choice", shuffle: true, gap: true,
          prompt: "“My friends are <u>farmers</u>.”" + GAP_PROMPT,
          words: [n("Amīcī", "nom", "amīcus"), A(n("meī", "nom", "meus"), "amīcī"), v("sunt", "sum", "(they) are"), T(P(PR(n("agricolae", "pred", "agricola"), "amīcī", "are"), "."))],
          translation: "My friends are <b>farmers</b>.",
          options: forms(["agricolae", "agricolās", "agricola", "agricolārum"]), answer: "agricolae",
          whyNot: {
            "agricolās": "<i>Agricolās</i> is a direct object. <i>Sunt</i> takes none.",
            "agricola": "<i>Agricola</i> is one farmer. My friends are more than one.",
            "agricolārum": "<i>Agricolārum</i> means “of the farmers”. My friends <b>are</b> farmers."
          },
          clues: [
            { say: "After <i>sunt</i> the noun is nominative, like the subject. Not <b>-ās</b>.", eliminates: "agricolās" },
            { say: "<i>Sunt</i> is plural: more than one friend, so more than one farmer.", eliminates: "agricola" }
          ],
          why: "My friends <b>are</b> farmers: <b>agricolae</b>, nominative plural, the predicate nominative." }
      ]
    },

    /* ============================ FILE 2 ============================ */
    {
      id: "c4-neuter", n: 2, title: "The Neuter Disguise",
      blurb: "dōnum, dōna: one look for subject and object.",
      briefing: [
        { mood: "wave",
          say: "New chapter, new suspects: the <b>neuter</b> nouns. <i>Dōnum</i>, “gift”, is their model, and <i>cōnsilium</i>, “plan”, goes the same way. Neuter means “neither”: not masculine, not feminine." },
        { mood: "point", point: "notebook", chart: "c04-donum-consilium",
          say: "Most of their endings are the ones of <i>amīcus</i>: <i>dōnī</i>, <i>dōnō</i>, <i>dōnōrum</i>, <i>dōnīs</i>. The chart of <i>dōnum</i> and <i>cōnsilium</i> is in your <b>Notebook</b>." },
        { mood: "think",
          say: "Rule one: a neuter’s subject and its direct object look the same. <i>Dōnum</i> can be either, and so can the plural. The verb and the other words decide." },
        { mood: "point", show: "recap",
          say: "Rule two: the plural ends in <b>-a</b>. <i>Dōna</i> is many gifts, not one girl like <i>puella</i>, and not <i>puellā</i> with a long ā. Three suspects!" },
        { mood: "search", say: "Watch my method on a training case first." }
      ],
      recap: {
        kind: "suspects",
        items: [
          { k: "nom", label: "Nominative plural", meaning: "the gifts (subject)", text: "dōna: the gifts do something" },
          { k: "acc", label: "Accusative plural", meaning: "the gifts (direct object)", text: "dōna: the same form" },
          { k: "abl", label: "Ablative singular", meaning: "never for dōnum", text: "dōnō; the -ā of puellā is first declension" }
        ]
      },
      training: {
        id: "c4-neuter-training",
        title: "Training case: the -a of dōna",
        words: [
          n("Puella", "nom", "puella"),
          T(n("dōna", "acc", "dōnum")),
          P(v("amat", "amō", "loves"), ".")
        ],
        translation: "The girl loves <b>the gifts</b>.",
        suspects: aSuspects(),
        steps: [
          { id: "meet", kind: "say", mood: "point",
            say: "Our mystery word is <b>dōna</b>. It ends in <b>-a</b>, like <i>puella</i>. Is it a subject, a direct object, or an ablative like <i>puellā</i>?" },
          { id: "list", kind: "pick", mood: "think", eliminates: "abl",
            say: "Check the word list: <i>dōnum, dōnī</i>, neuter, second declension. Its ablative singular is <i>dōnō</i>. Can <i>dōna</i> be an ablative?",
            choices: [{ label: "No, that would be dōnō", correct: true }, { label: "Yes, like puellā" }],
            right: "Right! <i>Dōnum</i> is second declension, so its ablative is <i>dōnō</i>. The long <b>-ā</b> of <i>puellā</i> is first declension. One suspect ruled out!",
            wrong: "Look again: <i>dōnum</i> is second declension, so its ablative is <i>dōnō</i>. The long <b>-ā</b> of <i>puellā</i> belongs to the first declension." },
          { id: "verb", kind: "tap", mood: "search", target: 2, reveal: [2],
            say: "Rule one: <b>find the verb first.</b> Tap the verb in the sentence.",
            right: "<b>amat</b>, “loves”. It ends in <b>-t</b>: just one subject.",
            wrong: "That one is not the verb. The verb is the action word, and here it comes last." },
          { id: "doer", kind: "tap", mood: "point", target: 0, reveal: [0],
            say: "One person loves. Tap the one who loves.",
            right: "<b>Puella</b>, the girl: one girl, nominative singular. She is the subject.",
            wrong: "Look for a person, not a thing: gifts cannot love." },
          { id: "plural", kind: "pick", mood: "think", eliminates: "nom",
            say: "<i>Amat</i> has one subject, and it is the girl. Can <i>dōna</i>, many gifts, be a subject too?",
            choices: [{ label: "No, that job is taken", correct: true }, { label: "Yes, it can" }],
            right: "Right. <i>Amat</i> has one subject, the girl. And <i>dōna</i> is plural, so it could never be the subject of <i>amat</i>. Another suspect ruled out!",
            wrong: "<i>Amat</i> ends in <b>-t</b>: one subject, and that is <i>Puella</i>. <i>Dōna</i> is plural, so it cannot be the subject of <i>amat</i>." },
          { id: "verdict", kind: "answer", mood: "proud", answer: "acc", reveal: [1],
            say: "Only one suspect is left. What is <b>dōna</b> doing?",
            right: "Case closed! <b>dōna</b> is accusative plural: the girl loves <b>the gifts</b>.",
            wrong: "That suspect has been ruled out. Pick the one still standing." }
        ],
        outro: { mood: "proud", say: "That is my method for neuters: look for <b>n.</b> in the word list, find the verb and its subject, and see which job is left. Now you try!" }
      },
      questions: [
        { id: "c4-neu-1", type: "choice", shuffle: true,
          prompt: "Which form is the <b>nominative plural</b> of <i>dōnum</i>, “gift”?",
          options: forms(["dōna", "dōnī", "dōnum", "dōnīs"]), answer: "dōna",
          whyNot: {
            "dōnī": "<i>Dōnī</i> is “of the gift”. A neuter’s plural ends in <b>-a</b>, not <b>-ī</b>.",
            "dōnum": "<i>Dōnum</i> is one gift: the singular.",
            "dōnīs": "<i>Dōnīs</i> is “to” or “by” the gifts: dative or ablative plural."
          },
          clues: [
            { say: "<i>Dōnum</i> is one gift. The question asks for more than one.", eliminates: "dōnum" },
            { say: "<b>-īs</b> is “to” or “by” many gifts, not the subject.", eliminates: "dōnīs" }
          ],
          why: "<b>dōna</b>, “the gifts”. A neuter plural ends in <b>-a</b>, as subject and as direct object." },
        { id: "c4-neu-2", type: "choice", shuffle: true,
          prompt: "<i>Cōnsilium</i> means “plan”. Which form is “<b>of the plan</b>”?",
          options: forms(["cōnsiliī", "cōnsilium", "cōnsilia", "cōnsiliō"]), answer: "cōnsiliī",
          whyNot: {
            "cōnsilium": "<i>Cōnsilium</i> is “the plan” as subject or direct object.",
            "cōnsilia": "<i>Cōnsilia</i> is “the plans”: more than one, subject or direct object.",
            "cōnsiliō": "<i>Cōnsiliō</i> is “to” or “for the plan”, or “by” or “with the plan”."
          },
          clues: [
            { say: "<b>-a</b> on a neuter means many plans.", eliminates: "cōnsilia" },
            { say: "<b>-ō</b> means “to” or “by”, as in <i>amīcō</i>.", eliminates: "cōnsiliō" }
          ],
          why: "<b>cōnsiliī</b>, “of the plan”: the genitive singular, with <b>-ī</b> like <i>amīcī</i>. The word list shows it: <i>cōnsilium, cōnsiliī</i>." },
        { id: "c4-neu-3", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Ōtium", "acc", "ōtium")), P(v("amāmus", "amō", "we love"), ".")],
          translation: "We love <b>leisure</b>.",
          options: jobs(["acc", "nom", "gen", "dat"]), answer: "acc",
          whyNot: {
            nom: "<i>Amāmus</i> ends in <b>-mus</b>: “we” love. The subject is inside the verb.",
            gen: "“Of leisure” would be <i>ōtiī</i>.",
            dat: "“To” or “for leisure” would be <i>ōtiō</i>. And loving is not giving."
          },
          clues: [
            { say: "<i>Amāmus</i> means “we love”: the subject is “we”, inside the verb.", eliminates: "nom" },
            { say: "“Of leisure” would end in <b>-ī</b>: <i>ōtiī</i>.", eliminates: "gen" }
          ],
          why: "<b>Ōtium</b> gets the loving: the direct object. A neuter’s <b>-um</b> is the same for subject and object, so the verb decides." },
        { id: "c4-neu-4", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Cōnsilium", "nom", "cōnsilium")), A(n("tuum", "nom", "tuus"), "cōnsilium"), n("mē", "acc", "mē"), P(v("servat", "servō", "saves"), ".")],
          translation: "<b>Your plan</b> saves me.",
          options: jobs(["nom", "acc", "gen", "voc"]), answer: "nom",
          whyNot: {
            acc: "The direct object is <i>mē</i>, “me”. <i>Servat</i> still needs a subject: one thing that saves.",
            gen: "“Of the plan” would be <i>cōnsiliī</i>.",
            voc: "No <i>Ō</i> and no comma: nobody is talking to the plan."
          },
          clues: [
            { say: "<i>Mē</i> is the one who gets saved: the direct object.", eliminates: "acc" },
            { say: "No <i>Ō</i> and no comma, so nobody is being called.", eliminates: "voc" }
          ],
          why: "<i>Servat</i> needs a subject: <b>Cōnsilium</b>. Its <b>-um</b> could be an object, but <i>mē</i> has that job." },
        { id: "c4-neu-5", type: "choice", shuffle: true,
          prompt: "Three of these words name one thing. Which one names <b>more than one</b>?",
          options: forms(["perīcula", "porta", "cūra", "fortūna"]), answer: "perīcula",
          whyNot: {
            "porta": "<i>Porta, portae</i> is first declension: one gate.",
            "cūra": "<i>Cūra, cūrae</i> is first declension: <i>cūra</i> is one care.",
            "fortūna": "<i>Fortūna, fortūnae</i> is first declension: one fortune."
          },
          clues: [
            { say: "<i>Cūra, cūrae</i> is first declension, like <i>puella</i>. Its <b>-a</b> is one.", eliminates: "cūra" },
            { say: "<i>Porta, portae</i> is first declension too: one gate.", eliminates: "porta" }
          ],
          why: "<b>perīcula</b>, “dangers”, is neuter: its <b>-a</b> is many." },
        { id: "c4-neu-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [SINE(true), n("cūrā", "abl", "cūra", { tag: "after sine" }), T(n("dōna", "acc", "dōnum")), P(v("damus", "dō", "we give"), ".")],
          translation: "We give <b>gifts</b> without a care.",
          options: jobs(["acc", "abl", "nom", "gen"]), answer: "acc",
          whyNot: {
            abl: "The ablative after <i>sine</i> is <i>cūrā</i>, with a long ā. The ablative of <i>dōnum</i> would be <i>dōnō</i>.",
            nom: "<i>Damus</i> ends in <b>-mus</b>: “we” give. The subject is inside the verb.",
            gen: "“Of the gifts” would be <i>dōnōrum</i>."
          },
          clues: [
            { say: "<i>Damus</i> ends in <b>-mus</b>: “we” give. So the subject is in the verb.", eliminates: "nom" },
            { say: "<i>Sine</i> takes the ablative, and that is <i>cūrā</i>. The ablative of <i>dōnum</i> would be <i>dōnō</i>.", eliminates: "abl" }
          ],
          why: "We give <b>dōna</b>: direct object, accusative plural. <i>Cūrā</i>, with a long <b>-ā</b>, is the ablative." },
        { id: "c4-neu-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher gives the boys <u>a plan</u>.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), n("puerīs", "dat", "puer"), T(n("cōnsilium", "acc", "cōnsilium")), P(v("dat", "dō", "gives"), ".")],
          translation: "The teacher gives the boys <b>a plan</b>.",
          options: forms(["cōnsilium", "cōnsiliō", "cōnsiliī", "cōnsilia"]), answer: "cōnsilium",
          whyNot: {
            "cōnsiliō": "<i>Cōnsiliō</i> is “to” or “by” a plan. The boys receive: <i>puerīs</i>.",
            "cōnsiliī": "<i>Cōnsiliī</i> is “of the plan”. The plan is what the teacher gives.",
            "cōnsilia": "<i>Cōnsilia</i> is more than one plan. The teacher gives <b>a</b> plan."
          },
          clues: [
            { say: "The boys receive the plan: <i>puerīs</i>. So the plan does not end in <b>-ō</b>.", eliminates: "cōnsiliō" },
            { say: "The teacher gives <b>one</b> plan, so not the plural <b>-a</b>.", eliminates: "cōnsilia" }
          ],
          why: "The teacher gives one plan: the direct object, <b>cōnsilium</b>, the same form as the subject." },
        { id: "c4-neu-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Perīcula", "nom", "perīculum")), n("nautās", "acc", "nauta"), P(v("terrent", "terreō", "(they) frighten"), ".")],
          translation: "<b>Dangers</b> frighten the sailors.",
          options: jobs(["nom", "acc", "gen", "voc"]), answer: "nom",
          whyNot: {
            acc: "<i>Nautās</i>, with <b>-ās</b>, is the direct object: the sailors get frightened.",
            gen: "“Of the dangers” would be <i>perīculōrum</i>.",
            voc: "No <i>Ō</i> and no comma: nobody is talking to the dangers."
          },
          clues: [
            { say: "<i>Nautās</i> ends in <b>-ās</b>: the sailors get frightened. That is the direct object’s job.", eliminates: "acc" },
            { say: "“Of the dangers” would be <i>perīculōrum</i>, with <b>-ōrum</b>.", eliminates: "gen" }
          ],
          why: "<i>Terrent</i> needs a plural subject: <b>Perīcula</b>, “dangers”, nominative plural." },
        { id: "c4-neu-9", type: "sentence", shuffle: true,
          prompt: "Two words end in <b>-a</b>. What job does the highlighted one do?",
          words: [T(n("Magistra", "nom", "magister")), n("dōna", "acc", "dōnum"), n("puellīs", "dat", "puella"), P(v("dat", "dō", "gives"), ".")],
          translation: "<b>The teacher</b> gives gifts to the girls.",
          options: jobs(["nom", "acc", "abl", "voc"]), answer: "nom",
          whyNot: {
            acc: "As a direct object, <i>magistra</i> would be <i>magistram</i>.",
            abl: "The ablative would be <i>magistrā</i>, with a long ā. Here the a is short.",
            voc: "No <i>Ō</i> and no comma: nobody is talking to the teacher."
          },
          clues: [
            { say: "<i>Dōna</i> is what gets given: that is the direct object’s job.", eliminates: "acc" },
            { say: "A first-declension ablative ends in a long <b>-ā</b>. <i>Magistra</i> has a short a.", eliminates: "abl" }
          ],
          why: "<i>Dat</i> needs one giver: <b>Magistra</b>, nominative singular. <i>Dōna</i> is a neuter plural: the gifts." },
        { id: "c4-neu-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher has <u>remedies</u>.”" + GAP_PROMPT,
          words: [n("Magistra", "nom", "magister"), T(n("remedia", "acc", "remedium")), P(v("habet", "habeō", "has"), ".")],
          translation: "The teacher has <b>remedies</b>.",
          options: forms(["remedia", "remedium", "remediī", "remediīs"]), answer: "remedia",
          whyNot: {
            "remedium": "<i>Remedium</i> is one remedy.",
            "remediī": "<i>Remediī</i> is “of the remedy”.",
            "remediīs": "<i>Remediīs</i> is “to” or “by” the remedies."
          },
          clues: [
            { say: "“Remedies” is more than one: not <b>-um</b>.", eliminates: "remedium" },
            { say: "<i>Remedium</i> is neuter, so its plural is not <b>-ī</b> like <i>amīcī</i>.", eliminates: "remediī" }
          ],
          why: "What she has: <b>remedia</b>, neuter plural, direct object." }
      ]
    },

    /* ============================ FILE 3 ============================ */
    {
      id: "c4-pred", n: 3, title: "Who Is What?",
      blurb: "After est and sunt: the predicate nominative, not the direct object.",
      briefing: [
        { mood: "wave",
          say: "Most verbs do something to someone: <i>Vir agricolam laudat</i>, “The man praises the farmer.” The farmer gets the praise: direct object, accusative." },
        { mood: "point",
          say: "<i>Sum</i> is different. It does nothing to anyone. It joins the subject to what the subject <b>is</b>: <i>Vir est agricola</i>, “The man is a farmer.”" },
        { mood: "think", show: "recap",
          say: "That word is the <b>predicate nominative</b>. It names the same person as the subject, so it is nominative too: <i>agricola</i>, not <i>agricolam</i>." },
        { mood: "point",
          say: "A describing word can do the same job: <i>Vir est bonus</i>, “The man is good.” That is a <b>predicate adjective</b>. It matches its subject: <i>Puellae sunt bonae</i>." },
        { mood: "search", say: "So when you see <i>est</i> or <i>sunt</i>, ask: <b>the subject is what?</b> Let’s go!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "Subject: who or what is it about? It matches the verb’s ending." },
          { k: "pred", text: "With est or sunt: what the subject is. Nominative too." },
          { k: "acc", text: "Direct object: what gets the action? Sum never takes one." }
        ]
      },
      questions: [
        { id: "c4-pred-1", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Fēmina", "nom", "fēmina"), v("est", "sum", "is"), T(P(PR(n("magistra", "pred", "magister"), "fēmina"), "."))],
          translation: "The woman is <b>a teacher</b>.",
          options: jobs(["pred", "nom", "acc", "gen"]), answer: "pred",
          whyNot: {
            nom: "The subject is <i>Fēmina</i>, the woman.",
            acc: "<i>Est</i> takes no direct object.",
            gen: "“Of the teacher” would be <i>magistrae</i>."
          },
          clues: [
            { say: "<i>Est</i> takes no direct object. And there is no <b>-am</b>.", eliminates: "acc" },
            { say: "No <b>-ae</b>: nothing here belongs to anyone.", eliminates: "gen" }
          ],
          why: "<b>magistra</b> says what the woman <b>is</b>: predicate nominative." },
        { id: "c4-pred-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Fēmina", "nom", "fēmina"), T(n("magistram", "acc", "magister")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The woman praises <b>the teacher</b>.",
          options: jobs(["acc", "pred", "nom", "dat"]), answer: "acc",
          whyNot: {
            pred: "A predicate nominative needs <i>est</i> or <i>sunt</i>.",
            nom: "A subject would be <i>magistra</i>, with no <b>-m</b>.",
            dat: "“To the teacher” is <i>magistrae</i>."
          },
          clues: [
            { say: "The verb is <i>laudat</i>, “praises”, not <i>est</i>.", eliminates: "pred" },
            { say: "<b>-am</b> is not a subject’s ending.", eliminates: "nom" }
          ],
          why: "<b>magistram</b> gets the praise: direct object, accusative." },
        { id: "c4-pred-3", type: "choice", shuffle: true, gap: true,
          prompt: "“My son is <u>your friend</u>.” Which form is “friend”?",
          words: [n("Fīlius", "nom", "fīlius"), A(n("meus", "nom", "meus"), "fīlius"), v("est", "sum", "is"), T(PR(n("amīcus", "pred", "amīcus"), "fīlius")), P(A(n("tuus", "pred", "tuus"), "amīcus"), ".")],
          translation: "My son is <b>your friend</b>.",
          options: forms(["amīcus", "amīcum", "amīcī", "amīcō"]), answer: "amīcus",
          whyNot: {
            "amīcum": "<i>Amīcum</i> is a direct object. After <i>est</i>, the word is nominative, like the subject.",
            "amīcī": "<i>Amīcī</i> is “of the friend”, or friends. My son is one friend.",
            "amīcō": "<i>Amīcō</i> is “to” or “by” a friend."
          },
          clues: [
            { say: "<i>Est</i> takes no direct object: not <b>-um</b>.", eliminates: "amīcum" },
            { say: "My son is one person: one friend.", eliminates: "amīcī" }
          ],
          why: "<b>amīcus</b> says what my son is: predicate nominative, like <i>Fīlius</i>." },
        { id: "c4-pred-4", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Ōtium", "nom", "ōtium"), v("est", "sum", "is"), T(P(n("bonum", "pred", "bonus", { tag: "adjective" }), "."))],
          translation: "Leisure is <b>good</b>.",
          options: adjJobs(["pred", "acc", "nom", "gen"]), answer: "pred",
          whyNot: {
            acc: "<i>Bonum</i> ends in <b>-um</b>, but it goes with <i>ōtium</i>, a neuter. And <i>est</i> takes no direct object.",
            nom: "The subject is <i>Ōtium</i>, leisure. <i>Bonum</i> says what it is like.",
            gen: "“Of the good” would be <i>bonī</i>."
          },
          clues: [
            { say: "<i>Est</i> takes no direct object, so this <b>-um</b> is not the object’s ending.", eliminates: "acc" },
            { say: "“Of” would need the genitive, <i>bonī</i>.", eliminates: "gen" }
          ],
          why: "Leisure <b>is</b> good: <b>bonum</b> is a predicate adjective. It matches <i>ōtium</i>: neuter, nominative, singular." },
        { id: "c4-pred-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The girls are <u>good</u>.” Which form is “good”?",
          words: [n("Puellae", "nom", "puella"), v("sunt", "sum", "(they) are"), T(P(PR(n("bonae", "pred", "bonus"), "puellae", "are"), "."))],
          translation: "The girls are <b>good</b>.",
          options: forms(["bonae", "bona", "bonās", "bonī"]), answer: "bonae",
          whyNot: {
            "bona": "<i>Bona</i> goes with one girl, or with neuter things. The girls are more than one.",
            "bonās": "<i>Bonās</i> goes with a direct object, and <i>sunt</i> takes none.",
            "bonī": "<i>Bonī</i> is masculine. The girls are feminine."
          },
          clues: [
            { say: "<i>Sunt</i> is plural: more than one girl.", eliminates: "bona" },
            { say: "<i>Sunt</i> takes no direct object: not <b>-ās</b>.", eliminates: "bonās" }
          ],
          why: "More than one girl, feminine, nominative: <b>bonae</b>, like its subject." },
        { id: "c4-pred-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Puerī", "nom", "puer"), v("sunt", "sum", "(they) are"), T(P(PR(n("amīcī", "pred", "amīcus"), "puerī", "are"), "."))],
          translation: "The boys are <b>friends</b>.",
          options: jobs(["pred", "nom", "acc", "voc"]), answer: "pred",
          whyNot: {
            nom: "The subject is <i>Puerī</i>, the boys.",
            acc: "<i>Sunt</i> takes no direct object.",
            voc: "No <i>Ō</i> and no comma: nobody is being called."
          },
          clues: [
            { say: "<i>Sunt</i> takes no direct object: no <b>-ōs</b> here.", eliminates: "acc" },
            { say: "No <i>Ō</i> and no comma, so nobody is talked to.", eliminates: "voc" }
          ],
          why: "The boys <b>are</b> friends: <b>amīcī</b>, predicate nominative." },
        { id: "c4-pred-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmers praise <u>the poets</u>.”" + GAP_PROMPT,
          words: [n("Agricolae", "nom", "agricola"), T(n("poētās", "acc", "poēta")), P(v("laudant", "laudō", "(they) praise"), ".")],
          translation: "The farmers praise <b>the poets</b>.",
          options: forms(["poētās", "poētae", "poēta", "poētārum"]), answer: "poētās",
          whyNot: {
            "poētae": "<i>Poētae</i> would be a subject. The poets get the praise.",
            "poēta": "<i>Poēta</i> is one poet. Here there are more.",
            "poētārum": "<i>Poētārum</i> means “of the poets”."
          },
          clues: [
            { say: "<i>Laudant</i> is not <i>sunt</i>: it does something to someone.", eliminates: "poētae" },
            { say: "“The poets” is more than one.", eliminates: "poēta" }
          ],
          why: "The poets get the praise: <b>poētās</b>, accusative plural." },
        { id: "c4-pred-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmers are <u>poets</u>.”" + GAP_PROMPT,
          words: [n("Agricolae", "nom", "agricola"), v("sunt", "sum", "(they) are"), T(P(PR(n("poētae", "pred", "poēta"), "agricolae", "are"), "."))],
          translation: "The farmers are <b>poets</b>.",
          options: forms(["poētae", "poētās", "poēta", "poētārum"]), answer: "poētae",
          whyNot: {
            "poētās": "<i>Poētās</i> is a direct object. <i>Sunt</i> takes none: the farmers <b>are</b> poets, the same people.",
            "poēta": "<i>Poēta</i> is one poet. The farmers are more than one.",
            "poētārum": "<i>Poētārum</i> means “of the poets”. The farmers <b>are</b> poets."
          },
          clues: [
            { say: "<i>Sunt</i> does nothing to anyone, so not <b>-ās</b>.", eliminates: "poētās" },
            { say: "<i>Agricolae</i> are more than one, so they are more than one poet.", eliminates: "poēta" }
          ],
          why: "The farmers <b>are</b> poets, the same people: <b>poētae</b>, nominative plural." },
        { id: "c4-pred-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(PR(n("Magistrī", "pred", "magister"), "“we”", "are")), P(v("sumus", "sum", "we are"), ".")],
          translation: "We are <b>teachers</b>.",
          options: jobs(["pred", "nom", "gen", "acc"]), answer: "pred",
          whyNot: {
            nom: "<i>Sumus</i> means “we are”: the subject is “we”, inside the verb. <i>Magistrī</i> says what we are.",
            gen: "If <i>Magistrī</i> meant “of the teacher”, the sentence would not say what we are.",
            acc: "A direct object would be <i>magistrōs</i>, and <i>sumus</i> takes none."
          },
          clues: [
            { say: "<i>Sumus</i> takes no direct object: no <b>-ōs</b> here.", eliminates: "acc" },
            { say: "<i>Sumus</i> means “we are”: the subject is “we”, in the verb.", eliminates: "nom" }
          ],
          why: "The subject “we” is in <i>sumus</i>. <b>Magistrī</b> says what we are: the predicate nominative, plural." },
        { id: "c4-pred-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Vīta", "nom", "vīta"), n("nautae", "gen", "nauta"), NON(), v("est", "sum", "is"), T(P(PR(n("ōtium", "pred", "ōtium"), "vīta"), "."))],
          translation: "A sailor’s life is not <b>leisure</b>.",
          options: jobs(["pred", "acc", "nom", "gen"]), answer: "pred",
          whyNot: {
            acc: "Neuter <b>-um</b> can be either, but <i>est</i> takes no object.",
            nom: "The subject is <i>Vīta</i>, “life”.",
            gen: "“Of the sailor” is <i>nautae</i>."
          },
          clues: [
            { say: "<i>Est</i> takes no direct object, whatever the ending looks like.", eliminates: "acc" },
            { say: "The word that tells whose is <i>nautae</i>, “of the sailor”.", eliminates: "gen" }
          ],
          why: "<b>ōtium</b> says what life is not: predicate nominative." }
      ]
    },

    /* ============================ FILE 4 ============================ */
    {
      id: "c4-agree", n: 4, title: "Partners in Three Genders",
      blurb: "bonus, bona, bonum: match every partner, and meet the good and the bad.",
      briefing: [
        { mood: "wave",
          say: "Describing words now have three genders: <i>magnus</i> with a masculine noun like <i>vir</i>, <i>magna</i> with a feminine one like <i>puella</i>, and <i>magnum</i> with a neuter one like <i>dōnum</i>." },
        { mood: "point", point: "notebook", chart: "c04-magnus",
          say: "The whole chart of <i>magnus, magna, magnum</i> is in your <b>Notebook</b>. Its neuter goes just like <i>dōnum</i>: <i>magnum</i>, and <i>magna</i> in the plural." },
        { mood: "think", show: "recap",
          say: "A describing word takes the gender, the number and the case of its noun: <i>vir bonus</i>, <i>puella bona</i>, <i>dōnum bonum</i>." },
        { mood: "point",
          say: "Sometimes the noun is left out. Then the describing word is the noun: <i>bonī</i>, “good people”; <i>malī</i>, “bad people”; <i>multa</i>, “many things”." },
        { mood: "search", say: "Partners first, then the words with no partner. Let’s go!" }
      ],
      recap: {
        kind: "endings",
        items: [
          { ending: "-us", k: "nom", number: "singular", example: "vir bonus", meaning: "a good man: masculine", hook: "The describing word takes the gender of its noun." },
          { ending: "-a", k: "nom", number: "singular", example: "puella bona", meaning: "a good girl: feminine", hook: "The describing word takes the gender of its noun." },
          { ending: "-um", k: "nom", number: "singular", example: "dōnum bonum", meaning: "a good gift: neuter", hook: "The describing word takes the gender of its noun." }
        ]
      },
      questions: [
        { id: "c4-agr-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl has a <u>small</u> gift.” Which form is “small”?",
          words: [n("Puella", "nom", "puella"), n("dōnum", "acc", "dōnum"), T(A(n("parvum", "acc", "parvus"), "dōnum")), P(v("habet", "habeō", "has"), ".")],
          translation: "The girl has a <b>small</b> gift.",
          options: forms(["parvum", "parvus", "parva", "parvō"]), answer: "parvum",
          whyNot: {
            "parvus": "<i>Parvus</i> is masculine. <i>Dōnum</i> is neuter.",
            "parva": "<i>Parva</i> goes with <i>puella</i>, or with <i>dōna</i>.",
            "parvō": "<i>Parvō</i> is “to” or “by” a small gift."
          },
          clues: [
            { say: "<i>Dōnum</i> is neuter: not the masculine <b>-us</b>.", eliminates: "parvus" },
            { say: "The gift is what she has: no “to” or “by”, so not <b>-ō</b>.", eliminates: "parvō" }
          ],
          why: "<i>Dōnum</i> is neuter and singular, so its partner is <b>parvum</b>." },
        { id: "c4-agr-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>good</u> woman gives advice.” Which form is “good”?",
          words: [n("Fēmina", "nom", "fēmina"), T(A(n("bona", "nom", "bonus"), "fēmina")), n("cōnsilium", "acc", "cōnsilium"), P(v("dat", "dō", "gives"), ".")],
          translation: "The <b>good</b> woman gives advice.",
          options: forms(["bona", "bonus", "bonum", "bonam"]), answer: "bona",
          whyNot: {
            "bonus": "<i>Bonus</i> is masculine. A woman is feminine.",
            "bonum": "<i>Bonum</i> would go with <i>cōnsilium</i>.",
            "bonam": "<i>Bonam</i> is for a woman who <b>gets</b> the action."
          },
          clues: [
            { say: "A woman is feminine: not <b>-us</b>.", eliminates: "bonus" },
            { say: "“Good” describes the woman, not the advice. So it is not neuter.", eliminates: "bonum" }
          ],
          why: "<i>Fēmina</i> is feminine, nominative, singular: <b>bona</b>." },
        { id: "c4-agr-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors see <u>great</u> dangers.” Which form is “great”?",
          words: [n("Nautae", "nom", "nauta"), n("perīcula", "acc", "perīculum"), T(A(n("magna", "acc", "magnus"), "perīcula")), P(v("vident", "videō", "(they) see"), ".")],
          translation: "The sailors see <b>great</b> dangers.",
          options: forms(["magna", "magnās", "magnōs", "magnae"]), answer: "magna",
          whyNot: {
            "magnās": "<i>Magnās</i> goes with feminine plural objects, like <i>rosās</i>. <i>Perīcula</i> is neuter.",
            "magnōs": "<i>Magnōs</i> goes with masculine plural objects, like <i>amīcōs</i>.",
            "magnae": "<i>Magnae</i> is feminine plural, as in <i>puellae magnae</i>. <i>Perīcula</i> is neuter."
          },
          clues: [
            { say: "<i>Perīcula</i> is neuter, so its partner is neuter too. Not the masculine <b>-ōs</b>.", eliminates: "magnōs" },
            { say: "Not <b>-ās</b>: that is the feminine.", eliminates: "magnās" }
          ],
          why: "<i>Perīcula</i> is neuter plural, so its partner is <b>magna</b>: a plural, not a girl!" },
        { id: "c4-agr-4", type: "choice", shuffle: true,
          prompt: "<i>Cōnsilia</i> means “plans”. Which form of <i>bonus</i> goes with it?",
          options: forms(["bona", "bonae", "bonōs", "bonum"]), answer: "bona",
          whyNot: {
            "bonae": "<i>Bonae</i> is feminine plural, for <i>puellae</i>.",
            "bonōs": "<i>Bonōs</i> is masculine plural, for <i>amīcōs</i>.",
            "bonum": "<i>Bonum</i> goes with one plan: <i>cōnsilium bonum</i>."
          },
          clues: [
            { say: "<i>Cōnsilia</i> is plural: many plans. Not <b>-um</b>.", eliminates: "bonum" },
            { say: "<i>Cōnsilia</i> is neuter: not the feminine <b>-ae</b>.", eliminates: "bonae" }
          ],
          why: "Neuter plural, like <i>Cōnsilia</i>: <b>bona</b>, “good plans”." },
        { id: "c4-agr-5", type: "choice", shuffle: true, gap: true,
          prompt: "“We praise the <u>good</u> poet.” Which form is “good”?",
          words: [n("Poētam", "acc", "poēta"), T(A(n("bonum", "acc", "bonus"), "poētam")), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We praise the <b>good</b> poet.",
          options: forms(["bonum", "bonam", "bonus", "bonō"]), answer: "bonum",
          whyNot: {
            "bonam": "<i>Bonam</i> matches the <b>-am</b> of <i>Poētam</i>, but it is feminine. A poet is masculine.",
            "bonus": "<i>Bonus</i> is the subject form. We do the praising, and the poet gets it.",
            "bonō": "<i>Bonō</i> would mean “to” or “by” the poet."
          },
          clues: [
            { say: "<i>Poēta</i> is masculine, so its partner does not end in <b>-am</b>.", eliminates: "bonam" },
            { say: "<i>Laudāmus</i>: “we” praise. The poet gets the praise, so not the subject’s <b>-us</b>.", eliminates: "bonus" }
          ],
          why: "The poet gets the praise: masculine accusative singular, <b>bonum</b>. This <b>-um</b> is masculine." },
        { id: "c4-agr-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys have <u>many</u> gifts.” Which form is “many”?",
          words: [n("Puerī", "nom", "puer"), n("dōna", "acc", "dōnum"), T(A(n("multa", "acc", "multus"), "dōna")), P(v("habent", "habeō", "(they) have"), ".")],
          translation: "The boys have <b>many</b> gifts.",
          options: forms(["multa", "multōs", "multī", "multae"]), answer: "multa",
          whyNot: {
            "multōs": "<i>Multōs</i> is masculine. <i>Dōna</i> is neuter.",
            "multī": "<i>Multī</i> would match <i>Puerī</i>, not the gifts.",
            "multae": "<i>Multae</i> is feminine, for girls or women."
          },
          clues: [
            { say: "“Many” describes the gifts, not the boys.", eliminates: "multī" },
            { say: "<i>Dōna</i> is neuter: not the masculine <b>-ōs</b>.", eliminates: "multōs" }
          ],
          why: "“Many” goes with <i>dōna</i>: neuter, plural, accusative, <b>multa</b>." },
        { id: "c4-agr-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Bonōs", "acc", "bonus", { tag: "good people" })), x("semper", "semper", "always"), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We always praise <b>good people</b>.",
          options: jobs(["acc", "nom", "gen", "dat"]), answer: "acc",
          whyNot: {
            nom: "<i>Laudāmus</i> ends in <b>-mus</b>: “we” praise. The subject is in the verb.",
            gen: "“Of good people” would be <i>bonōrum</i>.",
            dat: "“To good people” would be <i>bonīs</i>. And praising is not giving."
          },
          clues: [
            { say: "<i>Laudāmus</i>: “we” praise. The subject is in the verb.", eliminates: "nom" },
            { say: "“Of” would need <i>bonōrum</i>, with <b>-ōrum</b>.", eliminates: "gen" }
          ],
          why: "No noun here: <b>Bonōs</b> means “good people”. They get the praise: the direct object." },
        { id: "c4-agr-8", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Bad people</u> do not love wisdom.”" + GAP_PROMPT,
          words: [T(n("Malī", "nom", "malus", { tag: "bad people" })), n("sapientiam", "acc", "sapientia"), NON(), P(v("amant", "amō", "(they) love"), ".")],
          translation: "<b>Bad people</b> do not love wisdom.",
          options: forms(["Malī", "Malōs", "Mala", "Malōrum"]), answer: "Malī",
          whyNot: {
            "Malōs": "<i>Malōs</i> is a direct object.",
            "Mala": "<i>Mala</i> means “bad things”. Things do not love.",
            "Malōrum": "<i>Malōrum</i> means “of bad people”."
          },
          clues: [
            { say: "<i>Amant</i> needs a subject, so not <b>-ōs</b>.", eliminates: "Malōs" },
            { say: "“Of” would need <b>-ōrum</b>. Here they do the loving.", eliminates: "Malōrum" }
          ],
          why: "<b>Malī</b>, “bad people”: a describing word used as a noun." },
        { id: "c4-agr-9", type: "choice", shuffle: true, gap: true,
          prompt: "“We have <u>many things</u>.”" + GAP_PROMPT,
          words: [T(n("Multa", "acc", "multus", { tag: "many things" })), P(v("habēmus", "habeō", "we have"), ".")],
          translation: "We have <b>many things</b>.",
          options: forms(["Multa", "Multōs", "Multī", "Multās"]), answer: "Multa",
          whyNot: {
            "Multōs": "<i>Multōs</i> would be “many people”, masculine. Things are neuter.",
            "Multī": "<i>Multī</i> would be “many people” as the subject. We do the having.",
            "Multās": "<i>Multās</i> is feminine: many women or girls."
          },
          clues: [
            { say: "Things are neuter, not masculine: not <b>-ōs</b>.", eliminates: "Multōs" },
            { say: "We do the having: the subject is in <i>habēmus</i>. Not the subject’s <b>-ī</b>.", eliminates: "Multī" }
          ],
          why: "With no noun, a neuter plural means “things”: <b>Multa</b>, “many things”. It is the direct object of <i>habēmus</i>." },
        { id: "c4-agr-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet’s advice is <u>kind</u>.” Which form is “kind”?",
          words: [n("Cōnsilium", "nom", "cōnsilium"), n("poētae", "gen", "poēta"), v("est", "sum", "is"), T(P(PR(n("hūmānum", "pred", "hūmānus"), "cōnsilium"), "."))],
          translation: "The poet’s advice is <b>kind</b>.",
          options: forms(["hūmānum", "hūmānus", "hūmāna", "hūmānae"]), answer: "hūmānum",
          whyNot: {
            "hūmānus": "<i>Hūmānus</i> would match <i>poēta</i>: in Rome, poets were men.",
            "hūmāna": "<i>Hūmāna</i> is feminine, or neuter plural.",
            "hūmānae": "<i>Hūmānae</i> matches <i>poētae</i>, not the advice."
          },
          clues: [
            { say: "What is kind? The advice, <i>cōnsilium</i>, not the poet.", eliminates: "hūmānus" },
            { say: "<i>Poētae</i> means “of the poet”. Its <b>-ae</b> is no clue for “kind”.", eliminates: "hūmānae" }
          ],
          why: "“Kind” describes the advice: <b>hūmānum</b>, neuter like <i>Cōnsilium</i>." }
      ]
    }
  ];

  /* ------------------------------------------------------------------ export */
  (root.CD_UNITS = root.CD_UNITS || {})["4"] = {
    chapter: 4, grade: 6,
    title: "Second declension neuters; sum",
    bookTitle: "Second Declension Neuters; Adjectives; Present of Sum; Predicate Nominatives; Substantives",
    jobs: JOBS,
    method: [
      { title: "Find the verb", text: "A form of sum, like est or sunt? It takes no direct object: the word that says what the subject is stays nominative." },
      { title: "Check for n.", text: "A neuter looks the same as subject and object: -um, and -a in the plural. Its -a is never one girl." },
      { title: "Match the partner", text: "A describing word takes its noun’s gender, number and case. With no noun, bonī means good people." }
    ],
    /* the Notebook's word list: every word of the Latin sentences with its full dictionary entry */
    wordList: {
      intro: "Every Latin word from the sentences of the case files, with its full dictionary entry. For a noun: the word, its genitive, its gender (m. = masculine, f. = feminine, n. = neuter) and its meaning. For a describing word: its three forms. For a verb: its principal parts.",
      groups: [
        { title: "Verbs (principal parts; <i>sum</i> is new)", items: [
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist (<i>sum</i>, <i>es</i>, <i>est</i>, <i>sumus</i>, <i>estis</i>, <i>sunt</i>)" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "terreō, terrēre, terruī, territum", en: "to frighten, to terrify" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" }
        ] },
        { title: "Nouns (second declension neuter: new)", items: [
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "ōtium, ōtiī", note: "n.", en: "leisure, peace" },
          { la: "perīculum, perīculī", note: "n.", en: "danger, risk" },
          { la: "remedium, remediī", note: "n.", en: "cure, remedy" }
        ] },
        { title: "Other nouns", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "cūra, cūrae", note: "f.", en: "care, attention, caution, anxiety" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "fortūna, fortūnae", note: "f.", en: "fortune, luck" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "schoolmaster, teacher, master (m.); schoolmistress, teacher, mistress (f.)" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "sapientia, sapientiae", note: "f.", en: "wisdom" },
          { la: "vīta, vītae", note: "f.", en: "life; mode of life" }
        ] },
        { title: "Describing words (adjectives: <i>-us</i>, <i>-a</i>, <i>-um</i>)", items: [
          { la: "bonus, bona, bonum", en: "good, kind (<i>bonī</i>: good people; <i>bona</i>: good things)" },
          { la: "hūmānus, hūmāna, hūmānum", en: "human; humane, kind; refined, cultivated" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "malus, mala, malum", en: "bad, wicked, evil (<i>malī</i>: bad people)" },
          { la: "meus, mea, meum", en: "my" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things)" },
          { la: "parvus, parva, parvum", en: "small, little" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" }
        ] },
        { title: "Other words", items: [
          { la: "in", note: "preposition (takes the ablative)", en: "in, on" },
          { la: "mē", en: "me, myself" },
          { la: "nōn", en: "not" },
          { la: "semper", en: "always" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
