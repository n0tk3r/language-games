/*!
 * Case Detective: the case files of Wheelock's chapter 15 (7th grade, Latin IB), unit "15" (2.18).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["15"] and has no other effect. The game loads it when a
 * player's casebook opens chapter 15 (js/courses.js lists it, with its add-ons js/units/ch15t.js and ch15l.js).
 *
 * Strings named say / right / wrong / why / prompt / translation / hook / en (of the word list) / title (of
 * the unit and of a word-list group), and the texts in whyNot, may contain the inline tags <b>, <i> and <u>
 * only. Everything else is plain text: file titles and blurbs, the method, recap items, option labels and subs,
 * a word's g and tag, a word-list note.
 *
 * Shape: the unit shape of js/units/ch11.js. Everything not listed there is as in CD_DATA (see the header of
 * js/data.js):
 *
 * CD_UNITS["15"] = {
 *   chapter: 15, grade: 7, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   jobs:     { pred, means, manner, accomp, time, whole }   pred exactly as js/units/ch14.js defines it; means,
 *             manner, accomp and time exactly as js/units/ch18.js defines them (every field), so that a player who
 *             has both chapters sees one text; whole, the genitive of the whole, is this chapter's own
 *   method:   [{ title, text }] x3,
 *   (no charts of its own: the Notebook's charts of ūnus, duo, trēs and mīlia are the game's, in js/charts-cd.js;
 *   a beat of a file points there)
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c15-count      1  ūnus to decem; of these ten only ūnus, duo and trēs change
 *     c15-teens      2  ūndecim to vīgintī quīnque, and centum
 *     c15-duo        3  ūnīus, ūnī; duo, duae, duo and their cases
 *     c15-tres       4  trēs, tria, trium, tribus; mīlle and mīlia with the genitive
 *     c15-order      5  the ordinals prīmus to duodecimus, and vīcēsimus
 *     c15-whole      6  the genitive of the whole; ex or dē with the ablative after a number
 *     c15-time       7  the ablative of time when or within which
 *     c15-words      8  inter, itaque, and the chapter's words and five verbs
 *     c15-final      9  the chapter mixed
 *   ]
 * }
 * c15-duo, c15-tres and c15-final name the Notebook chart of their rounds (notebook: "<chart id>").
 * "Say It in English" (c15-say, file 10, add-on "15t") and "Say It in Latin" (c15-lat, file 11, add-on "15l") come
 * after these; then the "Every noun" (c15-nouns) and "Every verb" (c15-verbs) files, which the game makes.
 *
 * Words: chapters 1 to 15 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Every Latin card and every Latin word of a text is a real form of a word of chapters 1 to 15, macrons as the
 * book prints them (eleven to nineteen, ūndecimus and duodecimus with the long marks of the chapter's plan); the
 * forms of ūnus, duo, trēs and mīlia are those of the Notebook's charts (each cell's first form); quattuor to
 * centum, and mīlle, have one form; the ordinals go like magnus. Verbs: the six tenses of the indicative active.
 * A sum (Duo et duo sunt…) and a Roman numeral (VIII) are the prompts of choice questions with number cards.
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A card that names a case has
 * the key of the case; a card that names a job has the job's key (opts(), as in js/units/ch18.js).
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js. An ablative that does one of the jobs has the job's
 * key as its role (time, means, accomp, manner), and a genitive of the whole has "whole", as js/units/ch18.js
 * tags them; a describing word or number beside it keeps its case as its role, with the tag "describes X"; the
 * little word in front of it (cum) is a word of its own with no role. Other tags: "describes X" (a describing word
 * or a number that agrees with its noun), "says what X is", "after X" (a noun after in, dē, ex, ad, inter, cum).
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* the meaning of each noun, describing word and number: shown when a word is tapped, so it never tells the case.
     A number's meaning carries its Roman numeral; an ordinal's is the plain word. */
  var LEX = {
    "ager": "field, farm", "agricola": "farmer", "amīcus": "friend", "annus": "year", "bellum": "war",
    "Caesar": "Caesar", "Cicerō": "Cicero", "cīvis": "citizen", "cōnsul": "consul", "discipulus": "student, pupil",
    "dōnum": "gift", "fīlia": "daughter", "fīlius": "son", "frāter": "brother", "hōra": "hour", "Italia": "Italy",
    "labor": "labor, work, toil", "liber": "book", "carmen": "song, poem", "cōnsilium": "plan, advice", "verbum": "word", "pāx": "peace", "Graecus": "Greek", "prīncipium": "beginning", "litterae": "a letter (that is sent), literature",
    "magister": "teacher", "mare": "sea", "memoria": "memory", "nauta": "sailor", "nōmen": "name", "pars": "part, share",
    "pater": "father", "pecūnia": "money", "poēta": "poet", "porta": "gate", "puella": "girl", "puer": "boy",
    "rēgīna": "queen", "rēx": "king", "Rōma": "Rome", "rosa": "rose", "soror": "sister", "tempestās": "storm",
    "tempus": "time", "urbs": "city", "vir": "man", "virtūs": "courage, virtue",
    "bonus": "good, kind", "magnus": "large, great", "miser": "miserable, unfortunate", "multus": "much, many",
    "pulcher": "beautiful", "sōlus": "alone, only", "nūllus": "no, none", "tōtus": "whole",
    "mīlia": "thousands",
    "ūnus": "one (I)", "duo": "two (II)", "trēs": "three (III)", "quattuor": "four (IV)", "quīnque": "five (V)",
    "sex": "six (VI)", "septem": "seven (VII)", "octō": "eight (VIII)", "novem": "nine (IX)", "decem": "ten (X)",
    "ūndecim": "eleven (XI)", "duodecim": "twelve (XII)", "tredecim": "thirteen (XIII)", "quattuordecim": "fourteen (XIV)",
    "quīndecim": "fifteen (XV)", "sēdecim": "sixteen (XVI)", "septendecim": "seventeen (XVII)",
    "duodēvīgintī": "eighteen (XVIII)", "ūndēvīgintī": "nineteen (XIX)", "vīgintī": "twenty (XX)",
    "centum": "a hundred (C)", "mīlle": "a thousand (M)",
    "prīmus": "first", "secundus": "second", "tertius": "third", "quārtus": "fourth", "quīntus": "fifth",
    "sextus": "sixth", "septimus": "seventh", "octāvus": "eighth", "nōnus": "ninth", "decimus": "tenth",
    "ūndecimus": "eleventh", "duodecimus": "twelfth", "vīcēsimus": "twentieth",
    "centēsimus": "hundredth", "mīllēsimus": "thousandth",
    "novus": "new, strange", "aqua": "water", "nūbēs": "cloud", "tyrannus": "tyrant", "parvus": "small"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun or describing word, with the meaning of its entry */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** the plural of vīs: its own English, “strength” */
  function VR(form, role, extra) { return ext({ w: form, r: role, lemma: "vīs", g: "strength" }, extra); }
  /** a pronoun's form with the English of this form */
  function pr(form, role, lemma, gloss, extra) { return ext({ w: form, r: role, lemma: lemma, g: gloss }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** a word without a case of its own to find (an adverb, a little word, "not") */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }
  /** a describing word: its label names the noun it goes with */
  function A(word, noun) { word.tag = "describes " + noun; return word; }
  /** a predicate word: its label names the subject and the verb (“says what Cicerō is”) */
  function PR(word, subject, be) { word.tag = "says what " + subject + " " + be; return word; }
  /** after a little word that takes a case (“after dē”) */
  function AFTER(word, little) { word.tag = "after " + little; return word; }
  function cap(s, capital) { return capital ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function IN() { return x("in", "in", "in, on"); }
  function CUM(capital) { return x(cap("cum", capital), "cum", "with"); }
  function DE() { return x("dē", "dē", "about, down from"); }
  function AD() { return x("ad", "ad", "to, toward"); }
  /** ā / ab and trāns (chapter 14): no “by” here, the passive is chapter 18's */
  function AB(form) { return x(form, "ā / ab", "away from, from"); }
  function TRANS() { return x("trāns", "trāns", "across"); }
  function HODIE(capital) { return x(cap("hodiē", capital), "hodiē", "today"); }
  function NUNC(capital) { return x(cap("nunc", capital), "nunc", "now"); }
  function HERI(capital) { return x(cap("heri", capital), "heri", "yesterday"); }
  function NON() { return x("nōn", "nōn", "not"); }
  function EX(capital) { return x(cap("ex", capital), "ex", "out of, from"); }
  function SINE() { return x("sine", "sine", "without"); }
  function INTER() { return x("inter", "inter", "between, among"); }
  function ITAQUE(capital) { return x(cap("itaque", capital), "itaque", "and so, therefore"); }
  /** a number word or an ordinal beside its noun: its role is its case, its tag names the noun */
  function NUM(form, role, lemma, noun, extra) { return A(n(form, role, lemma, extra), noun); }

  /* ------------------------------------------------------------------- jobs */
  /* pred: the predicate nominative of js/units/ch14.js, the same in every field.
     means, manner, accomp, time: the jobs of the ablative of js/units/ch18.js, the same in every field (2.18).
     whole: the genitive of the whole, this chapter's own (2.18) */
  var JOBS = {
    pred: { key: "pred", name: "Predicate nominative", abbr: "Pred. nom.", question: "The subject is what?",
            job: "with sum, it says what the subject is; it is nominative, like the subject", tag: "says what the subject is",
            hook: "<i>Sum</i> works like an equals sign: <i>Vir est agricola</i>, the man = a farmer. Both sides are <b>nominative</b>. A describing word can stand there too: <i>Vir est bonus</i>.",
            of: "nom" },
    means: { key: "means", name: "Ablative of means", abbr: "Abl. means", question: "By what? With what?",
             job: "the thing used to do the action (no preposition)", tag: "by what",
             hook: "The <b>tool</b>: a thing, and never a preposition. <i>Pecūniā</i>, “with money”; <i>verbīs</i>, “by words”.", of: "abl" },
    manner: { key: "manner", name: "Ablative of manner", abbr: "Abl. manner", question: "How?",
              job: "how the action is done (cum + a word like care; with an adjective, cum may drop out)", tag: "how",
              hook: "<b>How</b> it is done: <i>cum cūrā</i>, “with care”. With an adjective, <i>cum</i> may drop out: <i>magnā cūrā</i> or <i>magnā cum cūrā</i>.", of: "abl" },
    accomp: { key: "accomp", name: "Ablative of accompaniment", abbr: "Abl. accomp.", question: "With whom?",
              job: "the person who goes along with someone (cum + the ablative)", tag: "with whom",
              hook: "A <b>companion</b>: <i>cum</i> + a person. <i>Cum amīcīs</i>, “with friends”.", of: "abl" },
    time: { key: "time", name: "Ablative of time when or within which", abbr: "Abl. time", question: "When? Within what time?",
            job: "when something happens, or within what time (no preposition)", tag: "when",
            hook: "A <b>time</b> word with no preposition: <i>eō tempore</i>, “at that time”; <i>ūnā hōrā</i>, “within one hour”.", of: "abl" },
    whole: { key: "whole", name: "Genitive of the whole", abbr: "Gen. whole", question: "Part of what?",
             job: "the whole of which a part or an amount is named", tag: "of what whole",
             hook: "The <b>whole</b> stands in the genitive: <i>pars urbis</i>, “part of the city”; <i>satis pecūniae</i>, “enough money”.", of: "gen" }
  };

  /* ---------------------------------------------------------------- options */
  var CASE_NAME = { nom: "Nominative", gen: "Genitive", dat: "Dative", acc: "Accusative", abl: "Ablative", voc: "Vocative", pred: "Nominative" };
  /* the case alone: what case is the noun? */
  function cases(keys) { return keys.map(function (k) { return { k: k, label: CASE_NAME[k] }; }); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* a meaning in plain words: [key, label] */
  function meanings(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  var CASE_PROMPT = "What case is the highlighted word?";
  var GAP_PROMPT = " Which form fills the gap?";
  /* the job question of js/units/ch18.js (2.17): a case that is not the answer, as the confusion it stands for */
  var CASE_OPTS = {
    nom: { label: "Nominative", sub: "The subject" },
    acc: { label: "Accusative", sub: "The direct object" },
    dat: { label: "Dative", sub: "To or for whom?" }
  };
  function opts(keys) {
    return keys.map(function (k) { return JOBS[k] ? { k: k, label: JOBS[k].name, sub: JOBS[k].question } : { k: k, label: CASE_OPTS[k].label, sub: CASE_OPTS[k].sub }; });
  }
  var JOB_PROMPT = "What job does the highlighted word do?";

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c15-count", n: 1, title: "Count to Ten: ūnus to decem",
      blurb: "Ten number words, and the three that change.",
      briefing: [
        { mood: "wave",
          say: "Latin counts: <i>ūnus, duo, trēs, quattuor, quīnque</i>." },
        { mood: "point",
          say: "Then <i>sex, septem, octō, novem, decem</i>. September was once the seventh month, December the tenth." },
        { mood: "think", show: "recap",
          say: "Of these ten, only <i>ūnus</i>, <i>duo</i> and <i>trēs</i> change to fit their noun. From <i>quattuor</i> to <i>decem</i>, each has one form: <i>quattuor puerī</i>, <i>quattuor puellās</i>." },
        { mood: "search",
          say: "Let’s count, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "one to five: ūnus, duo, trēs, quattuor, quīnque" },
          { k: "nom", text: "six to ten: sex, septem, octō, novem, decem" }
        ]
      },
      questions: [
        { id: "c15-count-1", type: "choice", shuffle: true,
          prompt: "Which word means “five”?",
          options: forms(["quīnque", "trēs", "octō", "decem"]), answer: "quīnque",
          whyNot: {
            "trēs": "<i>Trēs</i> is three, III, as in “triangle”, with three sides. Five, V, is two more.",
            "octō": "<i>Octō</i> is eight, VIII. Think of an octopus with its eight arms.",
            "decem": "<i>Decem</i> is ten, X: December was once the tenth month."
          },
          clues: [
            { say: "December was once the tenth month.", eliminates: "decem" },
            { say: "An octopus has eight arms.", eliminates: "octō" }
          ],
          why: "<b>Quīnque</b> is five, V. Count it on one hand: <i>ūnus, duo, trēs, quattuor, quīnque</i>." },
        { id: "c15-count-2", type: "choice", shuffle: true,
          prompt: "<i>Duo et duo sunt…</i> Which number is the sum?",
          options: forms(["quattuor", "duo", "quīnque", "octō"]), answer: "quattuor",
          whyNot: {
            "duo": "<i>Duo</i> is two: one of the two numbers, not their sum.",
            "quīnque": "<i>Quīnque</i> is five, one too many. Two and two make four.",
            "octō": "<i>Octō</i> is eight: that is four and four, not two and two."
          },
          clues: [
            { say: "The sum is larger than each of the numbers.", eliminates: "duo" },
            { say: "Two and two: count on your fingers. It is less than five.", eliminates: "quīnque" }
          ],
          why: "Read <i>et</i> as “and”, <i>sunt</i> as “are”: two and two are four, <b>quattuor</b>, IV. In IV the I before the V takes one away." },
        { id: "c15-count-3", type: "choice", shuffle: true,
          prompt: "Which word is the number VIII?",
          options: forms(["octō", "sex", "septem", "novem"]), answer: "octō",
          whyNot: {
            "sex": "<i>Sex</i> is six, VI: V and one I. VIII has three I’s after the V.",
            "septem": "<i>Septem</i> is seven, VII: V and two I’s. VIII has three, one more.",
            "novem": "<i>Novem</i> is nine, IX: the I before the X takes one away. VIII has no X at all."
          },
          clues: [
            { say: "VIII is V and three more.", eliminates: "sex" },
            { say: "An I before an X takes one away, but here the I’s come after V.", eliminates: "novem" }
          ],
          why: "Read VIII from the left: V is five, and each I after it adds one. Five and three are eight: <b>octō</b>. An octopus has eight arms." },
        { id: "c15-count-4", type: "choice", shuffle: true,
          prompt: "Which word means “seven”?",
          options: forms(["septem", "sex", "novem", "decem"]), answer: "septem",
          whyNot: {
            "sex": "<i>Sex</i> is six, VI, one less than seven. The month that was once the seventh is September, from <i>septem</i>.",
            "novem": "<i>Novem</i> is nine, IX. November was once the ninth month.",
            "decem": "<i>Decem</i> is ten, X. December was once the tenth month."
          },
          clues: [
            { say: "December was once the tenth month.", eliminates: "decem" },
            { say: "September was once the seventh month.", eliminates: "novem" }
          ],
          why: "<b>Septem</b> is seven, VII. September was once the seventh month of the Roman year." },
        { id: "c15-count-5", type: "choice", shuffle: true,
          prompt: "<i>Ūnus et ūnus sunt…</i> Which number is the sum?",
          options: forms(["duo", "ūnus", "quattuor", "decem"]), answer: "duo",
          whyNot: {
            "ūnus": "<i>Ūnus</i> is one: then nothing was added.",
            "quattuor": "<i>Quattuor</i> is four: that is two and two.",
            "decem": "<i>Decem</i> is ten, X. One and one is far less."
          },
          clues: [
            { say: "One was added to one: the sum is larger than one.", eliminates: "ūnus" },
            { say: "Two and two make four.", eliminates: "quattuor" }
          ],
          why: "One and one are two: <b>duo</b>, II, as in a duet, a song for two. <i>Et</i> is “and”, <i>sunt</i> is “are”." },
        { id: "c15-count-6", type: "choice", shuffle: true,
          prompt: "<i>Quattuor et quīnque sunt…</i> Which number is the sum?",
          options: forms(["novem", "octō", "decem", "septem"]), answer: "novem",
          whyNot: {
            "octō": "<i>Octō</i> is eight, one too few. Four and five make nine.",
            "decem": "<i>Decem</i> is ten, one too many: that would be five and five.",
            "septem": "<i>Septem</i> is seven, VII: four and three. Here five, <i>quīnque</i>, is added to four: two more."
          },
          clues: [
            { say: "Five and five would make ten.", eliminates: "decem" },
            { say: "Four and four would make eight.", eliminates: "octō" }
          ],
          why: "Four and five are nine: <b>novem</b>, IX. November was once the ninth month." },
        { id: "c15-count-7", type: "choice", shuffle: true,
          prompt: "Which word is the number VI?",
          options: forms(["sex", "quattuor", "septem", "novem"]), answer: "sex",
          whyNot: {
            "quattuor": "<i>Quattuor</i> is four, IV: there the I stands before the V and takes one away.",
            "septem": "<i>Septem</i> is seven, VII: V and two I’s. VI has one I after the V.",
            "novem": "<i>Novem</i> is nine, IX: an I before an X takes one away. VI has a V and no X."
          },
          clues: [
            { say: "Here the I stands after the V: it adds one.", eliminates: "quattuor" },
            { say: "VI has one I, not two.", eliminates: "septem" }
          ],
          why: "VI is five and one: six, <b>sex</b>. An I after the V adds one; an I before it takes one away." },
        { id: "c15-count-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor saw <u>ten</u> cities.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), T(NUM("decem", "acc", "decem", "urbēs")), n("urbēs", "acc", "urbs"), P(v("vīdit", "videō", "saw"), ".")],
          translation: "The sailor saw <b>ten</b> cities.",
          options: forms(["decem", "novem", "sex", "trēs"]), answer: "decem",
          whyNot: {
            "novem": "<i>Novem</i> is nine, IX: November was once the ninth month. The English says ten.",
            "sex": "<i>Sex</i> is six, VI, as in “sextet”, a group of six. The English says ten.",
            "trēs": "<i>Trēs</i> is three, III, as in “triangle”, with three sides. The English says ten."
          },
          clues: [
            { say: "Ten is X: December was once the tenth month.", eliminates: "novem" },
            { say: "Ten is more than six.", eliminates: "sex" }
          ],
          why: "Ten is <b>decem</b>. It keeps this one form beside <i>urbēs</i>, as beside any noun: from <i>quattuor</i> to <i>decem</i>, each number has one form." },
        { id: "c15-count-9", type: "choice", shuffle: true,
          prompt: "Which word means “one”?",
          options: forms(["ūnus", "sōlus", "nūllus", "tōtus"]), answer: "ūnus",
          whyNot: {
            "sōlus": "<i>Sōlus</i> is “alone, only”. It has <b>-īus</b> and <b>-ī</b> like <i>ūnus</i>, but it does not count.",
            "nūllus": "<i>Nūllus</i> is “no, none”: not one at all.",
            "tōtus": "<i>Tōtus</i> is “whole”: all of a thing, not a number."
          },
          clues: [
            { say: "<i>Nūllus</i> means none.", eliminates: "nūllus" },
            { say: "<i>Tōtus</i> means whole.", eliminates: "tōtus" }
          ],
          why: "<b>Ūnus</b> is one, I. It goes like <i>sōlus</i> and <i>tōtus</i> of chapter 9: <i>ūnīus</i>, “of one”, <i>ūnī</i>, “to one”." },
        { id: "c15-count-10", type: "choice", shuffle: true,
          prompt: "Which of these numbers changes its ending to fit its noun?",
          options: forms(["trēs", "quattuor", "septem", "decem"]), answer: "trēs",
          whyNot: {
            "quattuor": "<i>Quattuor</i> has one form for every case: <i>quattuor puerī</i>, <i>quattuor puellās</i>.",
            "septem": "<i>Septem</i> has one form for every case: <i>septem puerī</i>, <i>cum septem puerīs</i>.",
            "decem": "<i>Decem</i> has one form for every case: <i>decem urbēs</i>, <i>in decem urbibus</i>."
          },
          clues: [
            { say: "From <i>quattuor</i> to <i>decem</i>, each number has one form.", eliminates: "quattuor" },
            { say: "<i>Septem</i> stays <i>septem</i> in every case.", eliminates: "septem" }
          ],
          why: "Of the numbers one to ten, only <i>ūnus</i>, <i>duo</i> and <b>trēs</b> change: <i>trēs</i>, <i>tria</i>, <i>trium</i>, <i>tribus</i>." },
        { id: "c15-count-11", type: "choice", shuffle: true,
          prompt: "Which of these numbers never changes its ending?",
          options: forms(["octō", "ūnus", "duo", "trēs"]), answer: "octō",
          whyNot: {
            "ūnus": "<i>Ūnus</i> changes: <i>ūna</i> for a girl, <i>ūnum</i> for a thing or an object.",
            "duo": "<i>Duo</i> changes: <i>duae</i> for girls, <i>duōbus</i> “to two” or “with two”.",
            "trēs": "<i>Trēs</i> changes: <i>tria</i> for a neuter, <i>trium</i> “of three”."
          },
          clues: [
            { say: "<i>Ūnus</i> has <i>ūna</i> and <i>ūnum</i> beside it.", eliminates: "ūnus" },
            { say: "Two girls are <i>duae puellae</i>.", eliminates: "duo" }
          ],
          why: "From <i>quattuor</i> to <i>decem</i> a number has one form: <b>octō</b> <i>puerī</i>, <i>cum octō puerīs</i>." },
        { id: "c15-count-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy thinks about <u>four</u> books.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), DE(), T(NUM("quattuor", "abl", "quattuor", "librīs")), AFTER(n("librīs", "abl", "liber"), "dē"), P(v("cōgitat", "cōgitō", "thinks"), ".")],
          translation: "The boy thinks about <b>four</b> books.",
          options: forms(["quattuor", "quīnque", "trēs", "octō"]), answer: "quattuor",
          whyNot: {
            "quīnque": "<i>Quīnque</i> is five, V: a whole hand. The English says four, IV, one less.",
            "trēs": "<i>Trēs</i> is three, III. It would change after <i>dē</i>: <i>dē tribus librīs</i>. The English says four.",
            "octō": "<i>Octō</i> is eight, VIII, as in “octopus”. The English says four, half of that."
          },
          clues: [
            { say: "Four is one less than five.", eliminates: "quīnque" },
            { say: "Four is IV: less than eight.", eliminates: "octō" }
          ],
          why: "After <i>dē</i>, <i>librīs</i> is ablative, but four keeps its one form: <b>quattuor</b>. From <i>quattuor</i> to <i>decem</i>, each number has one form." },
        { id: "c15-count-13", type: "choice", shuffle: true,
          prompt: "Which word is the number IX?",
          options: forms(["novem", "octō", "decem", "sex"]), answer: "novem",
          whyNot: {
            "octō": "<i>Octō</i> is eight, VIII: V and three I’s. IX has no V.",
            "decem": "<i>Decem</i> is ten, X. In IX the I before the X takes one away.",
            "sex": "<i>Sex</i> is six, VI: an I after the V adds one. IX has no V."
          },
          clues: [
            { say: "There is an I before the X: one less than ten.", eliminates: "decem" },
            { say: "IX has no V in it.", eliminates: "sex" }
          ],
          why: "In IX the I stands before the X and takes one away: ten less one is nine, <b>novem</b>. November was once the ninth month." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c15-teens", n: 2, title: "Eleven to a Hundred",
      blurb: "-decim adds ten; dē counts back from twenty.",
      briefing: [
        { mood: "wave",
          say: "Eleven to seventeen are the unit and <i>-decim</i>, “ten”: <i>ūndecim, duodecim, tredecim, quattuordecim</i>." },
        { mood: "point",
          say: "<i>Quīndecim, sēdecim, septendecim</i>." },
        { mood: "think", show: "recap",
          say: "Eighteen and nineteen count back from twenty, <i>vīgintī</i>: <i>duodēvīgintī</i>, “two from twenty”; <i>ūndēvīgintī</i>, “one from twenty”." },
        { mood: "point",
          say: "After twenty, say the unit too: <i>vīgintī ūnus</i>, <i>vīgintī quīnque</i>. <i>Centum</i> is a hundred." },
        { mood: "search",
          say: "Let’s count higher, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "ūndecim, duodecim, tredecim, quattuordecim: eleven to fourteen" },
          { k: "nom", text: "quīndecim, sēdecim, septendecim: fifteen to seventeen" },
          { k: "nom", text: "duodēvīgintī, ūndēvīgintī: eighteen, nineteen" },
          { k: "nom", text: "vīgintī, twenty; centum, a hundred" }
        ]
      },
      questions: [
        { id: "c15-teen-1", type: "choice", shuffle: true,
          prompt: "Which word means “eleven”?",
          options: forms(["ūndecim", "duodecim", "ūndēvīgintī", "decem"]), answer: "ūndecim",
          whyNot: {
            "duodecim": "<i>Duodecim</i> is twelve, XII: <i>duo</i>, two, and <i>-decim</i>, ten. Eleven begins with <i>ūn-</i>, one.",
            "ūndēvīgintī": "<i>Ūndēvīgintī</i> is nineteen, XIX: one <b>from</b> twenty. Eleven is one <b>and</b> ten.",
            "decem": "<i>Decem</i> is ten, X. Eleven, XI, is one more: <i>ūn-</i>, one, and <i>-decim</i>, ten."
          },
          clues: [
            { say: "<i>Duo-</i> at the front means two.", eliminates: "duodecim" },
            { say: "<i>Dē</i> counts back from twenty: that is far more than eleven.", eliminates: "ūndēvīgintī" }
          ],
          why: "<b>Ūndecim</b> is one and ten: <i>ūn-</i> from <i>ūnus</i> and <i>-decim</i>, “ten”. Eleven, XI." },
        { id: "c15-teen-2", type: "choice", shuffle: true,
          prompt: "<i>Decem et duo sunt…</i> Which number is the sum?",
          options: forms(["duodecim", "ūndecim", "duodēvīgintī", "tredecim"]), answer: "duodecim",
          whyNot: {
            "ūndecim": "<i>Ūndecim</i> is eleven, XI: <i>ūn-</i>, one, and ten. Here two is added to ten, not one.",
            "duodēvīgintī": "<i>Duodēvīgintī</i> is eighteen, XVIII: two <b>from</b> twenty. Here two is added to ten.",
            "tredecim": "<i>Tredecim</i> is thirteen, XIII: <i>tre-</i> from <i>trēs</i>, three, and ten. Here only two is added."
          },
          clues: [
            { say: "<i>Dē</i> counts back from twenty.", eliminates: "duodēvīgintī" },
            { say: "<i>Tre-</i> comes from <i>trēs</i>, three.", eliminates: "tredecim" }
          ],
          why: "Ten and two are twelve: <b>duodecim</b>, <i>duo</i> and <i>-decim</i>, XII." },
        { id: "c15-teen-3", type: "choice", shuffle: true,
          prompt: "Which word is the number XIII?",
          options: forms(["tredecim", "trēs", "quattuordecim", "duodecim"]), answer: "tredecim",
          whyNot: {
            "trēs": "<i>Trēs</i> is three, III. The X in front adds ten.",
            "quattuordecim": "<i>Quattuordecim</i> is fourteen, XIV: the I before the V takes one away. XIII has no V.",
            "duodecim": "<i>Duodecim</i> is twelve, XII: two I’s after the X. XIII has three."
          },
          clues: [
            { say: "XIII has an X: it is more than ten.", eliminates: "trēs" },
            { say: "XIII has no V.", eliminates: "quattuordecim" }
          ],
          why: "Read XIII: X is ten, and three I’s add three. Ten and three: <b>tredecim</b>, <i>tre-</i> from <i>trēs</i> and <i>-decim</i>, ten." },
        { id: "c15-teen-4", type: "choice", shuffle: true,
          prompt: "Which word means “fourteen”?",
          options: forms(["quattuordecim", "quattuor", "sēdecim", "ūndecim"]), answer: "quattuordecim",
          whyNot: {
            "quattuor": "<i>Quattuor</i> is four, IV. Fourteen needs <i>-decim</i>, ten, as well.",
            "sēdecim": "<i>Sēdecim</i> is sixteen, XVI: <i>sē-</i> from <i>sex</i>, six, and ten. Fourteen begins with four.",
            "ūndecim": "<i>Ūndecim</i> is eleven, XI: <i>ūn-</i>, one, and ten. Fourteen begins with <i>quattuor</i>, four."
          },
          clues: [
            { say: "Fourteen is more than ten: look for <i>-decim</i>.", eliminates: "quattuor" },
            { say: "<i>Ūn-</i> at the front is one.", eliminates: "ūndecim" }
          ],
          why: "Fourteen is four and ten: <b>quattuordecim</b>, <i>quattuor</i> and <i>-decim</i>, XIV." },
        { id: "c15-teen-5", type: "choice", shuffle: true,
          prompt: "<i>Decem et quīnque sunt…</i> Which number is the sum?",
          options: forms(["quīndecim", "quīnque", "sēdecim", "quattuordecim"]), answer: "quīndecim",
          whyNot: {
            "quīnque": "<i>Quīnque</i> is five, V: then the ten was not added.",
            "sēdecim": "<i>Sēdecim</i> is sixteen, XVI: six and ten. Ten and five is one less.",
            "quattuordecim": "<i>Quattuordecim</i> is fourteen, XIV: four and ten. Here five is added, not four."
          },
          clues: [
            { say: "Ten was added: the sum is more than ten.", eliminates: "quīnque" },
            { say: "<i>Quattuor-</i> at the front is four.", eliminates: "quattuordecim" }
          ],
          why: "Ten and five are fifteen: <b>quīndecim</b>, from <i>quīnque</i> and <i>-decim</i>, XV." },
        { id: "c15-teen-6", type: "choice", shuffle: true,
          prompt: "Which word is the number XVI?",
          options: forms(["sēdecim", "sex", "septendecim", "quattuordecim"]), answer: "sēdecim",
          whyNot: {
            "sex": "<i>Sex</i> is six, VI. The X in front adds ten.",
            "septendecim": "<i>Septendecim</i> is seventeen, XVII: two I’s after the V. XVI has one.",
            "quattuordecim": "<i>Quattuordecim</i> is fourteen, XIV: there the I stands before the V."
          },
          clues: [
            { say: "XVI has an X: it is more than ten.", eliminates: "sex" },
            { say: "In XVI the I stands after the V: it adds one.", eliminates: "quattuordecim" }
          ],
          why: "Read XVI from the left: X is ten, V five, and the I one more. Sixteen: <b>sēdecim</b>, <i>sē-</i> from <i>sex</i> and <i>-decim</i>, ten." },
        { id: "c15-teen-7", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Seventeen</u> sailors remain in the city.”" + GAP_PROMPT,
          words: [T(NUM("Septendecim", "nom", "septendecim", "nautae")), n("nautae", "nom", "nauta"), IN(), AFTER(n("urbe", "abl", "urbs"), "in"), P(v("manent", "(re)maneō", "remain"), ".")],
          translation: "<b>Seventeen</b> sailors remain in the city.",
          options: forms(["Septendecim", "Septem", "Sēdecim", "Duodēvīgintī"]), answer: "Septendecim",
          whyNot: {
            "Septem": "<i>Septem</i> is seven, VII. Seventeen needs <i>-decim</i>, ten, as well.",
            "Sēdecim": "<i>Sēdecim</i> is sixteen, XVI: its <i>sē-</i> is from <i>sex</i>, six. Seventeen takes <i>septem</i> and ten.",
            "Duodēvīgintī": "<i>Duodēvīgintī</i> is eighteen, XVIII: two from twenty, one too many."
          },
          clues: [
            { say: "Seventeen is more than ten: look for <i>-decim</i>.", eliminates: "Septem" },
            { say: "<i>Dē</i> counts back from twenty: two from twenty is eighteen.", eliminates: "Duodēvīgintī" }
          ],
          why: "Seventeen is <b>septendecim</b>, <i>septem</i> and <i>-decim</i>. It keeps its one form beside <i>nautae</i>, as beside any noun." },
        { id: "c15-teen-8", type: "choice", shuffle: true,
          prompt: "Which word means “eighteen”?",
          options: forms(["duodēvīgintī", "duodecim", "ūndēvīgintī", "octō"]), answer: "duodēvīgintī",
          whyNot: {
            "duodecim": "<i>Duodecim</i> is twelve, XII: two <b>and</b> ten. Eighteen counts back from twenty.",
            "ūndēvīgintī": "<i>Ūndēvīgintī</i> is nineteen, XIX: <i>ūn-</i>, one, from twenty. Eighteen is two from twenty.",
            "octō": "<i>Octō</i> is eight, VIII. Eighteen is ten more."
          },
          clues: [
            { say: "It counts back: two from twenty.", eliminates: "duodecim" },
            { say: "Eighteen is more than ten.", eliminates: "octō" }
          ],
          why: "Eighteen is two from twenty: <i>duo</i>, <i>dē</i>, <i>vīgintī</i>, so <b>duodēvīgintī</b>, XVIII." },
        { id: "c15-teen-9", type: "choice", shuffle: true,
          prompt: "Which word is the number XIX?",
          options: forms(["ūndēvīgintī", "ūndecim", "duodēvīgintī", "novem"]), answer: "ūndēvīgintī",
          whyNot: {
            "ūndecim": "<i>Ūndecim</i> is eleven, XI: one <b>and</b> ten. XIX is one from twenty.",
            "duodēvīgintī": "<i>Duodēvīgintī</i> is eighteen, XVIII: <i>duo</i>, two, from twenty. XIX is only one from twenty.",
            "novem": "<i>Novem</i> is nine, IX. XIX has an X more: ten more."
          },
          clues: [
            { say: "XIX has two X’s: it is more than ten.", eliminates: "novem" },
            { say: "XIX is one from twenty, not two.", eliminates: "duodēvīgintī" }
          ],
          why: "XIX is ten and nine: nineteen, one from twenty. <i>Ūn-</i>, <i>dē</i>, <i>vīgintī</i>: <b>ūndēvīgintī</b>." },
        { id: "c15-teen-10", type: "choice", shuffle: true,
          prompt: "<i>Decem et decem sunt…</i> Which number is the sum?",
          options: forms(["vīgintī", "decem", "centum", "duodēvīgintī"]), answer: "vīgintī",
          whyNot: {
            "decem": "<i>Decem</i> is ten: one of the two numbers. The sum is larger.",
            "centum": "<i>Centum</i> is a hundred, C: ten tens, not two.",
            "duodēvīgintī": "<i>Duodēvīgintī</i> is eighteen: two from twenty, two too few."
          },
          clues: [
            { say: "Ten was added: the sum is more than ten.", eliminates: "decem" },
            { say: "A hundred is ten tens.", eliminates: "centum" }
          ],
          why: "Ten and ten are twenty: <b>vīgintī</b>, XX, two tens. Eighteen and nineteen count back from it: <i>duodēvīgintī</i>, <i>ūndēvīgintī</i>." },
        { id: "c15-teen-11", type: "choice", shuffle: true,
          prompt: "Which words mean “twenty-one”?",
          options: forms(["vīgintī ūnus", "ūndēvīgintī", "ūndecim", "vīgintī duo"]), answer: "vīgintī ūnus",
          whyNot: {
            "ūndēvīgintī": "<i>Ūndēvīgintī</i> is nineteen, XIX: one <b>from</b> twenty. Twenty-one is one more.",
            "ūndecim": "<i>Ūndecim</i> is eleven, XI: one and ten. Twenty-one begins with twenty, <i>vīgintī</i>.",
            "vīgintī duo": "<i>Vīgintī duo</i> is twenty-two, XXII: twenty and two. Twenty-one adds one, <i>ūnus</i>."
          },
          clues: [
            { say: "Twenty-one is more than twenty: it begins with <i>vīgintī</i>.", eliminates: "ūndecim" },
            { say: "<i>Dē</i> counts back: one from twenty is less than twenty.", eliminates: "ūndēvīgintī" }
          ],
          why: "Here twenty comes first, then the unit: <i>vīgintī</i>, twenty, and <i>ūnus</i>, one. So twenty-one is <b>vīgintī ūnus</b>, XXI." },
        { id: "c15-teen-12", type: "choice", shuffle: true,
          prompt: "<i>Duodecim et ūndecim sunt…</i> Which number is the sum?",
          options: forms(["vīgintī trēs", "tredecim", "vīgintī duo", "vīgintī quattuor"]), answer: "vīgintī trēs",
          whyNot: {
            "tredecim": "<i>Tredecim</i> is thirteen, XIII. Twelve and eleven make more than twenty.",
            "vīgintī duo": "<i>Vīgintī duo</i> is twenty-two, XXII, one too few. Add the units too: two and one are three.",
            "vīgintī quattuor": "<i>Vīgintī quattuor</i> is twenty-four, XXIV, one too many. Two and one are three, not four."
          },
          clues: [
            { say: "Twelve and eleven: more than twenty.", eliminates: "tredecim" },
            { say: "Ten and ten are twenty; two and one are three.", eliminates: "vīgintī quattuor" }
          ],
          why: "Add the tens, then the units: ten and ten are twenty, two and one are three. Twenty-three: <b>vīgintī trēs</b>, XXIII." },
        { id: "c15-teen-13", type: "choice", shuffle: true,
          prompt: "Which words are the number XXIV?",
          options: forms(["vīgintī quattuor", "quattuordecim", "vīgintī quīnque", "vīgintī ūnus"]), answer: "vīgintī quattuor",
          whyNot: {
            "quattuordecim": "<i>Quattuordecim</i> is fourteen, XIV: one X only.",
            "vīgintī quīnque": "<i>Vīgintī quīnque</i> is twenty-five, XXV. In XXIV the I before the V takes one away: four.",
            "vīgintī ūnus": "<i>Vīgintī ūnus</i> is twenty-one, XXI: the I after the X adds one. XXIV ends in IV, four."
          },
          clues: [
            { say: "XXIV has two X’s: twenty.", eliminates: "quattuordecim" },
            { say: "The I before the V takes one away.", eliminates: "vīgintī quīnque" }
          ],
          why: "Read XXIV in parts: XX is twenty, and IV is four, the I before the V taking one away. So <b>vīgintī quattuor</b>, twenty-four." },
        { id: "c15-teen-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The consul calls <u>a hundred</u> citizens.”" + GAP_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), T(NUM("centum", "acc", "centum", "cīvēs")), n("cīvēs", "acc", "cīvis"), P(v("vocat", "vocō", "calls"), ".")],
          translation: "The consul calls <b>a hundred</b> citizens.",
          options: forms(["centum", "decem", "vīgintī", "septendecim"]), answer: "centum",
          whyNot: {
            "decem": "<i>Decem</i> is ten, X. A hundred is ten tens.",
            "vīgintī": "<i>Vīgintī</i> is twenty, XX, two tens. A hundred is ten tens, C.",
            "septendecim": "<i>Septendecim</i> is seventeen, XVII: seven and ten. A hundred, C, is far more."
          },
          clues: [
            { say: "A hundred is C: ten tens.", eliminates: "decem" },
            { say: "<i>-decim</i> adds ten to a unit: far less than a hundred.", eliminates: "septendecim" }
          ],
          why: "A hundred is <b>centum</b>, C, as a century is a hundred years. It keeps its one form beside <i>cīvēs</i>, as beside any noun." }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c15-duo", n: 3, title: "One and Two: ūnus, duo", notebook: "c15-duo",
      blurb: "ūnīus, ūnī; duo, duae, duōbus.",
      briefing: [
        { mood: "wave",
          say: "You know <i>ūnus</i> from chapter 9. “Of one” is <i>ūnīus</i> and “to one” is <i>ūnī</i>, for a boy and for a girl." },
        { mood: "point",
          say: "<i>Duo</i>, “two”, has endings of its own: <i>duo puerī</i>, <i>duae puellae</i>, <i>duo bella</i>." },
        { mood: "think", show: "recap",
          say: "“To two” and “with two” are <i>duōbus</i> and <i>duābus</i>. The object forms are <i>duōs</i>, <i>duās</i>, <i>duo</i>." },
        { mood: "point", point: "notebook", chart: "c15-duo",
          say: "The chart shows every form. It is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s find the pairs, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "duo puerī, duae puellae, duo bella" },
          { k: "gen", text: "duōrum, duārum" },
          { k: "dat", text: "duōbus, duābus (the ablative too)" },
          { k: "acc", text: "duōs, duās, duo" }
        ]
      },
      questions: [
        { id: "c15-duo-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor praises the work <u>of one</u> boy.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), n("labōrem", "acc", "labor"), T(NUM("ūnīus", "gen", "ūnus", "puerī")), n("puerī", "gen", "puer"), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The sailor praises the work <b>of one</b> boy.",
          options: forms(["ūnīus", "ūnī", "ūnō", "ūnum"]), answer: "ūnīus",
          whyNot: {
            "ūnī": "<i>Ūnī</i> is “to one”, the dative, in every gender. The English says “of one”: <b>-īus</b>.",
            "ūnō": "<i>Ūnō</i> is the ablative, as in <i>cum ūnō puerō</i>. The English says “of one”, the genitive.",
            "ūnum": "<i>Ūnum</i> is the object form. The object here is <i>labōrem</i>, the work."
          },
          clues: [
            { say: "The object is <i>labōrem</i>.", eliminates: "ūnum" },
            { say: "“Of one”, not “to one”.", eliminates: "ūnī" }
          ],
          why: "The gap says “of one”. Like <i>sōlus</i> and <i>tōtus</i>, <i>ūnus</i> says “of one” with <b>-īus</b> in every gender: <b>ūnīus</b> <i>puerī</i>." },
        { id: "c15-duo-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet gives a rose <u>to one</u> girl.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(NUM("ūnī", "dat", "ūnus", "puellae")), n("puellae", "dat", "puella"), n("rosam", "acc", "rosa"), P(v("dat", "dō", "gives"), ".")],
          translation: "The poet gives a rose <b>to one</b> girl.",
          options: forms(["ūnī", "ūnā", "ūnam", "ūnīus"]), answer: "ūnī",
          whyNot: {
            "ūnā": "<i>Ūnā</i> is the ablative, as in <i>cum ūnā puellā</i>. “To one” is <i>ūnī</i>, for a girl too.",
            "ūnam": "<i>Ūnam</i> is the object form. The object here is <i>rosam</i>, the rose.",
            "ūnīus": "<i>Ūnīus</i> ends in <b>-īus</b>: “of one”. The rose is given to the girl: “to one”."
          },
          clues: [
            { say: "The rose is the object: <i>rosam</i>.", eliminates: "ūnam" },
            { say: "“To one”, not “of one”.", eliminates: "ūnīus" }
          ],
          why: "“To one” is <b>ūnī</b> in every gender. <i>Magnus</i> would say <i>magnae puellae</i>: <i>ūnus</i> differs only in “of” and “to”." },
        { id: "c15-duo-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl has <u>one</u> sister.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(NUM("ūnam", "acc", "ūnus", "sorōrem")), n("sorōrem", "acc", "soror"), P(v("habet", "habeō", "has"), ".")],
          translation: "The girl has <b>one</b> sister.",
          options: forms(["ūnam", "ūnum", "ūna", "ūnī"]), answer: "ūnam",
          whyNot: {
            "ūnum": "<i>Ūnum</i> is masculine or neuter. <i>Soror</i> is feminine.",
            "ūna": "<i>Ūna</i> is the subject form. The sister is the object: <i>sorōrem</i>.",
            "ūnī": "<i>Ūnī</i> is “to one”, the dative. Nothing is given to the sister: she is the one the girl has."
          },
          clues: [
            { say: "A sister is feminine.", eliminates: "ūnum" },
            { say: "Nothing is given to the sister.", eliminates: "ūnī" }
          ],
          why: "The sister is the object, and feminine: <b>ūnam</b>, like <i>magnam</i>. Only “of one” and “to one” differ from <i>magnus</i>." },
        { id: "c15-duo-4", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Two</u> sailors wait for the king.”" + GAP_PROMPT,
          words: [T(NUM("Duo", "nom", "duo", "nautae")), n("nautae", "nom", "nauta"), n("rēgem", "acc", "rēx"), P(v("exspectant", "exspectō", "wait for"), ".")],
          translation: "<b>Two</b> sailors wait for the king.",
          options: forms(["Duo", "Duae", "Duōs", "Duōbus"]), answer: "Duo",
          whyNot: {
            "Duae": "<i>Duae</i> is feminine. A sailor is masculine, though <i>nauta</i> ends in <b>-a</b>.",
            "Duōs": "<i>Duōs</i> is the object form. The sailors are the subject: they wait.",
            "Duōbus": "<i>Duōbus</i> is the dative or ablative, “to two” or “with two”. The sailors are the subject."
          },
          clues: [
            { say: "The sailors wait: they are the subject.", eliminates: "Duōs" },
            { say: "A sailor is a man, though <i>nauta</i> ends in <b>-a</b>.", eliminates: "Duae" }
          ],
          why: "Ask who waits: the sailors, the subject. <i>Nauta</i> is masculine, though it ends in <b>-a</b>: the masculine subject form, <b>duo</b>." },
        { id: "c15-duo-5", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Two</u> girls come to the gate.”" + GAP_PROMPT,
          words: [T(NUM("Duae", "nom", "duo", "puellae")), n("puellae", "nom", "puella"), AD(), AFTER(n("portam", "acc", "porta"), "ad"), P(v("veniunt", "veniō", "come"), ".")],
          translation: "<b>Two</b> girls come to the gate.",
          options: forms(["Duae", "Duo", "Duās", "Duābus"]), answer: "Duae",
          whyNot: {
            "Duo": "<i>Duo</i> is masculine, or the neuter subject or object form. Girls are feminine.",
            "Duās": "<i>Duās</i> is the object form. The girls are the subject: they come.",
            "Duābus": "<i>Duābus</i> is the dative or ablative, “to two” or “with two”. The girls are the subject."
          },
          clues: [
            { say: "Girls are feminine.", eliminates: "Duo" },
            { say: "The girls come: they are the subject.", eliminates: "Duās" }
          ],
          why: "Ask who comes: the girls, the subject. They are feminine, so <b>duae</b>, with the same <b>-ae</b> as <i>puellae</i>." },
        { id: "c15-duo-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The king wages <u>two</u> wars.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), T(NUM("duo", "acc", "duo", "bella")), n("bella", "acc", "bellum"), P(v("gerit", "gerō", "wages"), ".")],
          translation: "The king wages <b>two</b> wars.",
          options: forms(["duo", "duōs", "duās", "duōrum"]), answer: "duo",
          whyNot: {
            "duōs": "<i>Duōs</i> is the masculine object form. <i>Bella</i> is neuter.",
            "duās": "<i>Duās</i> is the feminine object form. <i>Bella</i> is neuter.",
            "duōrum": "<i>Duōrum</i> is “of two”. The wars are the object."
          },
          clues: [
            { say: "<i>Bellum</i> is neuter, not feminine.", eliminates: "duās" },
            { say: "The wars are the object, not “of” anything.", eliminates: "duōrum" }
          ],
          why: "<i>Bella</i> is a neuter object: <b>duo</b>. A neuter has one form for subject and object: <i>duo bella</i>." },
        { id: "c15-duo-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmer has <u>two</u> sons.”" + GAP_PROMPT,
          words: [n("Agricola", "nom", "agricola"), T(NUM("duōs", "acc", "duo", "fīliōs")), n("fīliōs", "acc", "fīlius"), P(v("habet", "habeō", "has"), ".")],
          translation: "The farmer has <b>two</b> sons.",
          options: forms(["duōs", "duās", "duae", "duōbus"]), answer: "duōs",
          whyNot: {
            "duās": "<i>Duās</i> is the feminine object form. Sons are masculine.",
            "duae": "<i>Duae</i> is the feminine subject form. The sons are the object.",
            "duōbus": "<i>Duōbus</i> is the dative or ablative, “to two” or “with two”. The sons are the object."
          },
          clues: [
            { say: "Sons are masculine.", eliminates: "duās" },
            { say: "Nothing is given to the sons, and no <i>cum</i> stands here.", eliminates: "duōbus" }
          ],
          why: "Ask what the farmer has: the sons, the object. Masculine, more than one: <b>duōs</b>, with the <b>-ōs</b> of <i>fīliōs</i>." },
        { id: "c15-duo-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher teaches <u>two</u> girls.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), T(NUM("duās", "acc", "duo", "puellās")), n("puellās", "acc", "puella"), P(v("docet", "doceō", "teaches"), ".")],
          translation: "The teacher teaches <b>two</b> girls.",
          options: forms(["duās", "duae", "duōs", "duābus"]), answer: "duās",
          whyNot: {
            "duae": "<i>Duae</i> is the subject form. <i>Magister</i> is the subject; the girls are the object.",
            "duōs": "<i>Duōs</i> is masculine. Girls are feminine.",
            "duābus": "<i>Duābus</i> is the dative or ablative, “to two” or “with two”. The girls are the object."
          },
          clues: [
            { say: "Girls are feminine.", eliminates: "duōs" },
            { say: "<i>Magister</i> is the subject.", eliminates: "duae" }
          ],
          why: "Ask who is taught: the girls, the object. Feminine, more than one: <b>duās</b>, with the <b>-ās</b> of <i>puellās</i>." },
        { id: "c15-duo-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The father <u>of the two</u> boys comes.”" + GAP_PROMPT,
          words: [n("Pater", "nom", "pater"), T(NUM("duōrum", "gen", "duo", "puerōrum")), n("puerōrum", "gen", "puer"), P(v("venit", "veniō", "comes"), ".")],
          translation: "The father <b>of the two</b> boys comes.",
          options: forms(["duōrum", "duārum", "duōs", "duōbus"]), answer: "duōrum",
          whyNot: {
            "duārum": "<i>Duārum</i> is feminine. Boys are masculine.",
            "duōs": "<i>Duōs</i> is the object form. <i>Venit</i> has no object.",
            "duōbus": "<i>Duōbus</i> is the dative or ablative, “to two” or “with two”. The English says “of”."
          },
          clues: [
            { say: "Boys are masculine.", eliminates: "duārum" },
            { say: "The father comes: there is no object.", eliminates: "duōs" }
          ],
          why: "Here “of the two boys” is the genitive, and boys are masculine: <b>duōrum</b>, with the <b>-ōrum</b> of <i>puerōrum</i>." },
        { id: "c15-duo-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The names <u>of the two</u> sisters are beautiful.”" + GAP_PROMPT,
          words: [n("Nōmina", "nom", "nōmen"), T(NUM("duārum", "gen", "duo", "sorōrum")), n("sorōrum", "gen", "soror"), PR(n("pulchra", "pred", "pulcher"), "Nōmina", "are"), P(v("sunt", "sum", "are"), ".")],
          translation: "The names <b>of the two</b> sisters are beautiful.",
          options: forms(["duārum", "duōrum", "duae", "duābus"]), answer: "duārum",
          whyNot: {
            "duōrum": "<i>Duōrum</i> is masculine or neuter. Sisters are feminine.",
            "duae": "<i>Duae</i> is the feminine subject form. The subject is <i>nōmina</i>, and the gap says “of the two”.",
            "duābus": "<i>Duābus</i> is the dative or ablative, “to two” or “with two”. The English says “of”."
          },
          clues: [
            { say: "Sisters are feminine.", eliminates: "duōrum" },
            { say: "<i>Nōmina</i> is the subject.", eliminates: "duae" }
          ],
          why: "“Of the two sisters”: the genitive, feminine, <b>duārum</b>. <i>Soror</i> is feminine, though it ends in <i>-or</i>." },
        { id: "c15-duo-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The father gives fields <u>to his two</u> sons.”" + GAP_PROMPT,
          words: [n("Pater", "nom", "pater"), T(NUM("duōbus", "dat", "duo", "fīliīs")), n("fīliīs", "dat", "fīlius"), n("agrōs", "acc", "ager"), P(v("dat", "dō", "gives"), ".")],
          translation: "The father gives fields <b>to his two</b> sons.",
          options: forms(["duōbus", "duābus", "duōs", "duōrum"]), answer: "duōbus",
          whyNot: {
            "duābus": "<i>Duābus</i> is the feminine dative or ablative. Sons are masculine.",
            "duōs": "<i>Duōs</i> is the object form. The object here is <i>agrōs</i>, the fields.",
            "duōrum": "<i>Duōrum</i> is “of the two”. The English says “to”."
          },
          clues: [
            { say: "Sons are masculine.", eliminates: "duābus" },
            { say: "The fields are the object: <i>agrōs</i>.", eliminates: "duōs" }
          ],
          why: "“To two sons”: the dative, masculine, <b>duōbus</b>. It is also the ablative: here <i>dat</i> shows it means “to”." },
        { id: "c15-duo-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen dines with <u>two</u> girls.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), CUM(), T(NUM("duābus", "abl", "duo", "puellīs")), AFTER(n("puellīs", "abl", "puella"), "cum"), P(v("cēnat", "cēnō", "dines"), ".")],
          translation: "The queen dines with <b>two</b> girls.",
          options: forms(["duābus", "duōbus", "duās", "duae"]), answer: "duābus",
          whyNot: {
            "duōbus": "<i>Duōbus</i> is the masculine or neuter dative or ablative. Girls are feminine.",
            "duās": "<i>Duās</i> is the object form. After <i>cum</i> comes the ablative.",
            "duae": "<i>Duae</i> is the feminine subject form. <i>Rēgīna</i> is the subject, and after <i>cum</i> comes the ablative."
          },
          clues: [
            { say: "Girls are feminine.", eliminates: "duōbus" },
            { say: "<i>Cum</i> takes the ablative.", eliminates: "duās" }
          ],
          why: "After <i>cum</i>, the ablative; girls are feminine: <b>duābus</b>. The dative is the same, “to two girls”." },
        { id: "c15-duo-13", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puer", "nom", "puer"), SINE(), T(NUM("duōbus", "abl", "duo", "amīcīs")), AFTER(n("amīcīs", "abl", "amīcus"), "sine"), P(v("venit", "veniō", "comes"), ".")],
          translation: "The boy comes without his <b>two</b> friends.",
          options: cases(["abl", "dat", "acc", "nom"]), answer: "abl",
          whyNot: {
            dat: "<i>Duōbus</i> can be the dative, “to two”, but nothing is given here: <i>sine</i> takes the ablative.",
            acc: "The masculine object form is <i>duōs</i>. Here it is <i>duōbus</i>, after <i>sine</i>.",
            nom: "The masculine subject form is <i>duo</i>. <i>Puer</i> is the subject."
          },
          clues: [
            { say: "<i>Puer</i> is the subject.", eliminates: "nom" },
            { say: "<i>Duōs</i> would be the object form.", eliminates: "acc" }
          ],
          why: "<i>Duōbus</i> is the dative or the ablative. After <i>sine</i>, “without”, it is the <b>ablative</b>, like <i>amīcīs</i>." }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c15-tres", n: 4, title: "Three and Thousands: mīlia", notebook: "c15-tres",
      blurb: "trēs, tria, tribus; mīlle and mīlia.",
      briefing: [
        { mood: "wave",
          say: "<i>Trēs</i>, “three”, goes like plurals you know: <i>trēs</i> like <i>cīvēs</i>, and for a neuter <i>tria</i>, like <i>maria</i>." },
        { mood: "point",
          say: "“Of three” is <i>trium</i>. “To three” and “with three” are <i>tribus</i>." },
        { mood: "think", show: "recap",
          say: "<i>Mīlle</i>, “a thousand”, has one form: <i>mīlle nautae</i>, <i>cum mīlle nautīs</i>." },
        { mood: "point", point: "notebook", chart: "c15-tres",
          say: "<i>Mīlia</i>, “thousands”, is a noun, and what is counted is genitive: <i>tria mīlia nautārum</i>. See your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s count them up, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "trēs poētae, tria carmina; mīlia" },
          { k: "gen", text: "trium; mīlium; tria mīlia nautārum" },
          { k: "dat", text: "tribus; mīlibus (the ablative too)" }
        ]
      },
      questions: [
        { id: "c15-tres-1", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Three</u> poets praise the king.”" + GAP_PROMPT,
          words: [T(NUM("Trēs", "nom", "trēs", "poētae")), n("poētae", "nom", "poēta"), n("rēgem", "acc", "rēx"), P(v("laudant", "laudō", "praise"), ".")],
          translation: "<b>Three</b> poets praise the king.",
          options: forms(["Trēs", "Tria", "Trium", "Tribus"]), answer: "Trēs",
          whyNot: {
            "Tria": "<i>Tria</i> ends in <b>-a</b>: the neuter form, as in <i>tria carmina</i>. <i>Poēta</i> ends in <b>-a</b> too, but a poet is masculine.",
            "Trium": "<i>Trium</i> ends in <b>-ium</b>: “of three”, like <i>cīvium</i>. The poets do the praising: they are the subject.",
            "Tribus": "<i>Tribus</i> is the dative or ablative, “to three” or “with three”. The poets are the subject."
          },
          clues: [
            { say: "The poets do the praising: they are the subject.", eliminates: "Trium" },
            { say: "A poet is masculine, though <i>poēta</i> ends in <b>-a</b>.", eliminates: "Tria" }
          ],
          why: "Ask who praises: the poets, the subject. With masculine and feminine nouns the subject form of “three” is <b>trēs</b>, like <i>cīvēs</i>; a neuter takes <i>tria</i>." },
        { id: "c15-tres-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The citizens hear <u>three</u> songs.”" + GAP_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), T(NUM("tria", "acc", "trēs", "carmina")), n("carmina", "acc", "carmen"), P(v("audiunt", "audiō", "hear"), ".")],
          translation: "The citizens hear <b>three</b> songs.",
          options: forms(["tria", "trēs", "trium", "tribus"]), answer: "tria",
          whyNot: {
            "trēs": "<i>Trēs</i> goes with masculine and feminine nouns, like <i>cīvēs</i>. <i>Carmen</i> is neuter, like <i>nōmen</i>.",
            "trium": "<i>Trium</i> is “of three”. The songs are the object: they are heard.",
            "tribus": "<i>Tribus</i> is the dative or ablative, “to three” or “with three”. The songs are what is heard: the object."
          },
          clues: [
            { say: "<i>Carmen</i> is neuter, like <i>nōmen</i>.", eliminates: "trēs" },
            { say: "The songs are heard: they are the object.", eliminates: "trium" }
          ],
          why: "Find the noun: <i>carmina</i>, neuter, the object. A neuter plural’s subject and object form ends in <b>-a</b>: <b>tria</b>, like <i>carmina</i> and <i>maria</i>." },
        { id: "c15-tres-3", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Rēx", "nom", "rēx"), T(NUM("trēs", "acc", "trēs", "fīliās")), n("fīliās", "acc", "fīlia"), P(v("habet", "habeō", "has"), ".")],
          translation: "The king has <b>three</b> daughters.",
          options: cases(["acc", "nom", "gen", "dat"]), answer: "acc",
          whyNot: {
            nom: "<i>Trēs</i> is the subject form too, but <i>rēx</i> is the subject. The daughters are the object.",
            gen: "The genitive, “of three”, would be <i>trium</i>, with <b>-ium</b>. Here the word is <i>trēs</i>: the subject or object form.",
            dat: "The dative, “to three”, would be <i>tribus</i>. Nothing is given here, and the word is <i>trēs</i>."
          },
          clues: [
            { say: "<i>Trium</i> would say “of three”.", eliminates: "gen" },
            { say: "The king is the subject: <i>rēx</i>.", eliminates: "nom" }
          ],
          why: "<i>Trēs</i> is the subject or the object form, so look at its noun: <i>fīliās</i>, with <b>-ās</b>, the object. <i>Trēs</i> agrees with it: <b>accusative</b>." },
        { id: "c15-tres-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The courage <u>of the three</u> men is great.”" + GAP_PROMPT,
          words: [n("Virtūs", "nom", "virtūs"), T(NUM("trium", "gen", "trēs", "virōrum")), n("virōrum", "gen", "vir"), PR(n("magna", "pred", "magnus"), "virtūs", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The courage <b>of the three</b> men is great.",
          options: forms(["trium", "tribus", "trēs", "tria"]), answer: "trium",
          whyNot: {
            "tribus": "<i>Tribus</i> is the dative or ablative, “to three” or “with three”. The English says “of”.",
            "trēs": "<i>Trēs</i> is the subject or object form. The English says “of the three”, and <i>virōrum</i> is a genitive.",
            "tria": "<i>Tria</i> is the neuter subject or object form. The men are masculine, and the English says “of”."
          },
          clues: [
            { say: "The English says “of the three men”.", eliminates: "trēs" },
            { say: "Men are not neuter.", eliminates: "tria" }
          ],
          why: "Look at the noun: <i>virōrum</i>, “of the men”, a genitive. The number agrees: “of three” is <b>trium</b> in every gender, with <b>-ium</b> like <i>cīvium</i>." },
        { id: "c15-tres-5", type: "choice", shuffle: true, gap: true,
          prompt: "“Cicero gives books <u>to three</u> friends.”" + GAP_PROMPT,
          words: [n("Cicerō", "nom", "Cicerō"), T(NUM("tribus", "dat", "trēs", "amīcīs")), n("amīcīs", "dat", "amīcus"), n("librōs", "acc", "liber"), P(v("dat", "dō", "gives"), ".")],
          translation: "Cicero gives books <b>to three</b> friends.",
          options: forms(["tribus", "trium", "trēs", "tria"]), answer: "tribus",
          whyNot: {
            "trium": "<i>Trium</i> ends in <b>-ium</b>: “of three”, like <i>cīvium</i>. The English says “to three”.",
            "trēs": "<i>Trēs</i> is the subject or object form. <i>Cicerō</i> is the subject, and <i>librōs</i>, the books, the object.",
            "tria": "<i>Tria</i> is the neuter subject or object form. Friends are not neuter, and the English says “to three”."
          },
          clues: [
            { say: "The books are the object: <i>librōs</i>.", eliminates: "trēs" },
            { say: "“To three”, not “of three”.", eliminates: "trium" }
          ],
          why: "Look at the noun: <i>amīcīs</i>, “to the friends”, the dative. “To three” is <b>tribus</b> in every gender; the same form is the ablative, “with three”." },
        { id: "c15-tres-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puella", "nom", "puella"), IN(), T(NUM("tribus", "abl", "trēs", "urbibus")), AFTER(n("urbibus", "abl", "urbs"), "in"), P(v("vīxit", "vīvō", "lived"), ".")],
          translation: "The girl lived in <b>three</b> cities.",
          options: cases(["abl", "dat", "acc", "gen"]), answer: "abl",
          whyNot: {
            dat: "<i>Tribus</i> can be the dative, “to three”, but here <i>in</i> takes the ablative.",
            acc: "The object form would be <i>trēs</i>, like <i>urbēs</i>. Here the word is <i>tribus</i>, like <i>urbibus</i>.",
            gen: "“Of three” would be <i>trium</i>, like <i>urbium</i>. Here the word is <i>tribus</i>, after <i>in</i>."
          },
          clues: [
            { say: "<i>Trēs</i> would be the object form.", eliminates: "acc" },
            { say: "<i>Trium</i> would say “of three”.", eliminates: "gen" }
          ],
          why: "<i>Tribus</i> is the dative or the ablative. After <i>in</i>, “in”, it is the <b>ablative</b>, like <i>urbibus</i>." },
        { id: "c15-tres-7", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>A thousand</u> sailors flee.”" + GAP_PROMPT,
          words: [T(NUM("Mīlle", "nom", "mīlle", "nautae")), n("nautae", "nom", "nauta"), P(v("fugiunt", "fugiō", "flee"), ".")],
          translation: "<b>A thousand</b> sailors flee.",
          options: forms(["Mīlle", "Mīlia", "Centum", "Mīlium"]), answer: "Mīlle",
          whyNot: {
            "Mīlia": "<i>Mīlia</i>, “thousands”, is a noun for two or more: it would need <i>nautārum</i>. The English says one thousand.",
            "Centum": "<i>Centum</i> is a hundred, C. The English says a thousand, M.",
            "Mīlium": "<i>Mīlium</i> is “of thousands”. The sailors are the subject: they flee."
          },
          clues: [
            { say: "A thousand is M, not C.", eliminates: "Centum" },
            { say: "One thousand, not thousands.", eliminates: "Mīlia" }
          ],
          why: "Count the thousands: one, M. One thousand is <b>mīlle</b>, a describing word with one form; it stands beside its noun like <i>centum</i>: <i>mīlle nautae</i>." },
        { id: "c15-tres-8", type: "choice", shuffle: true, gap: true,
          prompt: "“Two <u>thousand</u> sailors flee.”" + GAP_PROMPT,
          words: [NUM("Duo", "nom", "duo", "mīlia"), T(n("mīlia", "nom", "mīlia")), n("nautārum", "gen", "nauta"), P(v("fugiunt", "fugiō", "flee"), ".")],
          translation: "Two <b>thousand</b> sailors flee.",
          options: forms(["mīlia", "mīlle", "mīlium", "mīlibus"]), answer: "mīlia",
          whyNot: {
            "mīlle": "<i>Mīlle</i> is one thousand, with one form. <i>Duo</i> makes more than one: the plural noun <i>mīlia</i>.",
            "mīlium": "<i>Mīlium</i> ends in <b>-ium</b>: “of thousands”. The thousands flee: they are the subject.",
            "mīlibus": "<i>Mīlibus</i> is the dative or ablative, “to” or “with” thousands. The thousands flee: the subject."
          },
          clues: [
            { say: "Two of them: the plural.", eliminates: "mīlle" },
            { say: "The sailors flee: the subject.", eliminates: "mīlium" }
          ],
          why: "Count the thousands: two, so the plural noun <b>mīlia</b>, the subject. It is neuter, so <i>duo</i>; what is counted is genitive: <i>nautārum</i>." },
        { id: "c15-tres-9", type: "choice", shuffle: true, gap: true,
          prompt: "“Three thousand <u>citizens</u> are in the city.”" + GAP_PROMPT,
          words: [NUM("Tria", "nom", "trēs", "mīlia"), n("mīlia", "nom", "mīlia"), T(n("cīvium", "whole", "cīvis")), IN(), AFTER(n("urbe", "abl", "urbs"), "in"), P(v("sunt", "sum", "are"), ".")],
          translation: "Three thousand <b>citizens</b> are in the city.",
          options: forms(["cīvium", "cīvēs", "cīvibus", "cīvis"]), answer: "cīvium",
          whyNot: {
            "cīvēs": "<i>Cīvēs</i> is the subject or object form. <i>Mīlia</i> is a noun: “thousands of citizens”.",
            "cīvibus": "<i>Cīvibus</i> is “to the citizens”, or the ablative, as in <i>cum cīvibus</i>. After <i>mīlia</i>, the genitive.",
            "cīvis": "<i>Cīvis</i> is one citizen: the subject form, or “of the citizen”. There are thousands."
          },
          clues: [
            { say: "Thousands, so more than one citizen.", eliminates: "cīvis" },
            { say: "Nothing is given to the citizens.", eliminates: "cīvibus" }
          ],
          why: "<i>Mīlia</i> is a noun, so what is counted is genitive: <b>cīvium</b>, “of citizens”. English just says “three thousand citizens”." },
        { id: "c15-tres-10", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Three</u> thousand men come.”" + GAP_PROMPT,
          words: [T(NUM("Tria", "nom", "trēs", "mīlia")), n("mīlia", "nom", "mīlia"), n("virōrum", "whole", "vir"), P(v("veniunt", "veniō", "come"), ".")],
          translation: "<b>Three</b> thousand men come.",
          options: forms(["Tria", "Trēs", "Trium", "Tribus"]), answer: "Tria",
          whyNot: {
            "Trēs": "<i>Trēs</i> is masculine or feminine. The number goes with <i>mīlia</i>, and <i>mīlia</i> is neuter.",
            "Trium": "<i>Trium</i> is “of three”. The thousands are the subject: they come.",
            "Tribus": "<i>Tribus</i> is the dative or ablative, “to three” or “with three”. The thousands come: the subject."
          },
          clues: [
            { say: "The thousands come: they are the subject.", eliminates: "Tribus" },
            { say: "The number goes with <i>mīlia</i>, not with <i>virōrum</i>.", eliminates: "Trēs" }
          ],
          why: "Find the noun the number goes with: <i>mīlia</i>, not <i>virōrum</i>. <i>Mīlia</i> is neuter and the subject, so <b>tria</b>, like <i>tria carmina</i>." },
        { id: "c15-tres-11", type: "choice", shuffle: true, gap: true,
          prompt: "“He comes with two <u>thousand</u> men.”" + GAP_PROMPT,
          words: [CUM(true), NUM("duōbus", "abl", "duo", "mīlibus"), T(AFTER(n("mīlibus", "abl", "mīlia"), "cum")), n("virōrum", "whole", "vir"), P(v("venit", "veniō", "comes"), ".")],
          translation: "He comes with two <b>thousand</b> men.",
          options: forms(["mīlibus", "mīlia", "mīlium", "mīlle"]), answer: "mīlibus",
          whyNot: {
            "mīlia": "<i>Mīlia</i> is the subject or object form. <i>Cum</i> takes the ablative, as <i>duōbus</i> shows.",
            "mīlium": "<i>Mīlium</i> ends in <b>-ium</b>: “of thousands”. After <i>cum</i> the ablative, like <i>duōbus</i>.",
            "mīlle": "<i>Mīlle</i> is one thousand, with one form. <i>Duōbus</i> counts two: the plural noun."
          },
          clues: [
            { say: "Two of them: the plural.", eliminates: "mīlle" },
            { say: "<i>Cum</i> takes the ablative.", eliminates: "mīlia" }
          ],
          why: "<i>Mīlia</i> is a noun and changes: after <i>cum</i> the ablative, <i>duōbus</i> <b>mīlibus</b>, with <b>-ibus</b>. What is counted stays genitive: <i>virōrum</i>." },
        { id: "c15-tres-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The king of ten <u>thousand</u> citizens is good.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), NUM("decem", "gen", "decem", "mīlium"), T(n("mīlium", "gen", "mīlia")), n("cīvium", "whole", "cīvis"), PR(n("bonus", "pred", "bonus"), "rēx", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The king of ten <b>thousand</b> citizens is good.",
          options: forms(["mīlium", "mīlia", "mīlibus", "mīlle"]), answer: "mīlium",
          whyNot: {
            "mīlia": "<i>Mīlia</i> is the subject or object form. <i>Rēx</i> is the subject, and the English says “the king of”.",
            "mīlibus": "<i>Mīlibus</i> is the dative or ablative, “to” or “with” thousands. The English says “the king of”.",
            "mīlle": "<i>Mīlle</i> is one thousand, with one form. <i>Decem</i> counts ten: the plural noun."
          },
          clues: [
            { say: "Ten of them: the plural.", eliminates: "mīlle" },
            { say: "The king is the subject: <i>rēx</i>.", eliminates: "mīlia" }
          ],
          why: "Ask what the king is king of: of ten thousands. <i>Mīlia</i> is a noun, and its genitive ends in <b>-ium</b>: <b>mīlium</b>, like <i>cīvium</i>." },
        { id: "c15-tres-13", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), NUM("decem", "acc", "decem", "mīlia"), T(n("mīlia", "acc", "mīlia")), n("cīvium", "whole", "cīvis"), P(v("videt", "videō", "sees"), ".")],
          translation: "The consul sees ten <b>thousand</b> citizens.",
          options: cases(["acc", "nom", "gen", "abl"]), answer: "acc",
          whyNot: {
            nom: "<i>Mīlia</i> is the subject form too, but <i>cōnsul</i> is the subject. The thousands are seen.",
            gen: "“Of thousands” would be <i>mīlium</i>. The genitive here is <i>cīvium</i>.",
            abl: "The ablative would be <i>mīlibus</i>, as after <i>cum</i>. Here the word is <i>mīlia</i>, with no preposition."
          },
          clues: [
            { say: "<i>Mīlibus</i> would be the ablative.", eliminates: "abl" },
            { say: "The consul is the subject: <i>cōnsul</i>.", eliminates: "nom" }
          ],
          why: "Ask who sees: <i>cōnsul</i>, the subject. <i>Mīlia</i> is the subject or object form, and the thousands are seen: the object, <b>accusative</b>." }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c15-order", n: 5, title: "First, Second, Third: prīmus",
      blurb: "Number words that give the place in a row.",
      briefing: [
        { mood: "wave",
          say: "<i>Ūnus, duo, trēs</i> count. Other number words give the place in a row: <i>prīmus, secundus, tertius</i>, “first, second, third”." },
        { mood: "point",
          say: "<i>Quārtus, quīntus, sextus, septimus</i>: fourth to seventh." },
        { mood: "think", show: "recap",
          say: "<i>Octāvus, nōnus, decimus</i>; then <i>ūndecimus</i> and <i>duodecimus</i>. And <i>vīcēsimus</i>, “twentieth”." },
        { mood: "point",
          say: "Each goes like <i>magnus</i> and agrees with its noun: <i>prīmus puer</i>, <i>prīma puella</i>, <i>prīmum dōnum</i>." },
        { mood: "search",
          say: "Let’s put them in order, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "prīmus, secundus, tertius, quārtus: first to fourth" },
          { k: "nom", text: "quīntus, sextus, septimus, octāvus: fifth to eighth" },
          { k: "nom", text: "nōnus, decimus, ūndecimus, duodecimus: ninth to twelfth" }
        ]
      },
      questions: [
        { id: "c15-ord-1", type: "choice", shuffle: true,
          prompt: "Which word means “first”?",
          options: forms(["prīmus","ūnus","secundus","prīncipium"]), answer: "prīmus",
          whyNot: {
            "ūnus": "<i>Ūnus</i> is one, I: it counts. “First” gives the place in a row.",
            "secundus": "<i>Secundus</i> is “second”: the English word comes from it. Second is the next after the first.",
            "prīncipium": "<i>Prīncipium</i> is “a beginning”, a noun, not a number word."
          },
          clues: [
            { say: "<i>Prīncipium</i> is a noun, “a beginning”.", eliminates: "prīncipium" },
            { say: "Counting says “one”; the row says “first”.", eliminates: "ūnus" }
          ],
          why: "Ask: a count or a place? “First” is a place in a row: <b>prīmus</b>, as in English “primary”. <i>Ūnus</i>, “one”, counts." },
        { id: "c15-ord-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>second</u> song is beautiful.”" + GAP_PROMPT,
          words: [n("Carmen", "nom", "carmen"), T(NUM("secundum", "nom", "secundus", "Carmen")), PR(n("pulchrum", "pred", "pulcher"), "carmen", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The <b>second</b> song is beautiful.",
          options: forms(["secundum","duo","secundus","tertium"]), answer: "secundum",
          whyNot: {
            "duo": "<i>Duo</i> is two, II: it counts. The English says “the second”.",
            "secundus": "<i>Secundus</i> ends in <b>-us</b>: masculine, like <i>magnus</i>. <i>Carmen</i> is neuter, like <i>nōmen</i>.",
            "tertium": "<i>Tertium</i> is “third”, a neuter like <i>secundum</i>. The English says “second”."
          },
          clues: [
            { say: "Second, not third.", eliminates: "tertium" },
            { say: "One song: it is not counted.", eliminates: "duo" }
          ],
          why: "Find the noun: <i>carmen</i>, neuter, the subject. A number that gives the place changes like <i>magnus</i>: <b>secundum</b>, like <i>pulchrum</i>." },
        { id: "c15-ord-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The citizens praise the <u>third</u> king.”" + GAP_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), n("rēgem", "acc", "rēx"), T(NUM("tertium", "acc", "tertius", "rēgem")), P(v("laudant", "laudō", "praise"), ".")],
          translation: "The citizens praise the <b>third</b> king.",
          options: forms(["tertium","trēs","tertiam","tertius"]), answer: "tertium",
          whyNot: {
            "trēs": "<i>Trēs</i> is three, III: it counts. The English says “the third”.",
            "tertiam": "<i>Tertiam</i> ends in <b>-am</b>: feminine, like <i>magnam</i>. A king is masculine.",
            "tertius": "<i>Tertius</i> ends in <b>-us</b>: the subject form. The king is the object, <i>rēgem</i>."
          },
          clues: [
            { say: "A king is masculine.", eliminates: "tertiam" },
            { say: "The king is the object: <i>rēgem</i>.", eliminates: "tertius" }
          ],
          why: "Find the noun: <i>rēgem</i>, masculine, the object. “Third” changes like <i>magnus</i> to fit it: <b>tertium</b>, like <i>magnum rēgem</i>." },
        { id: "c15-ord-4", type: "choice", shuffle: true,
          prompt: "Which word means “fourth”?",
          options: forms(["quārtus","quattuor","quīntus","quattuordecim"]), answer: "quārtus",
          whyNot: {
            "quattuor": "<i>Quattuor</i> is four, IV: it counts. “Fourth” gives the place.",
            "quīntus": "<i>Quīntus</i> is “fifth”, like <i>quīnque</i>, five.",
            "quattuordecim": "<i>Quattuordecim</i> is fourteen, XIV: <i>quattuor</i> and <i>-decim</i>, four and ten. It counts."
          },
          clues: [
            { say: "<i>-decim</i> adds ten.", eliminates: "quattuordecim" },
            { say: "<i>Quīnque</i> is five.", eliminates: "quīntus" }
          ],
          why: "<b>Quārtus</b> is “fourth”: think of a quarter, one fourth. It gives the place in a row; <i>quattuor</i>, four, counts." },
        { id: "c15-ord-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>fifth</u> city is small.”" + GAP_PROMPT,
          words: [n("Urbs", "nom", "urbs"), T(NUM("quīnta", "nom", "quīntus", "Urbs")), PR(n("parva", "pred", "parvus"), "urbs", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The <b>fifth</b> city is small.",
          options: forms(["quīnta","quīnque","quīntus","quārta"]), answer: "quīnta",
          whyNot: {
            "quīnque": "<i>Quīnque</i> is five, V: it counts. The English says “the fifth”.",
            "quīntus": "<i>Quīntus</i> ends in <b>-us</b>: masculine, like <i>magnus</i>. <i>Urbs</i> is feminine.",
            "quārta": "<i>Quārta</i> is “fourth”. The English says “fifth”."
          },
          clues: [
            { say: "Fifth, not fourth.", eliminates: "quārta" },
            { say: "<i>Urbs</i> is feminine.", eliminates: "quīntus" }
          ],
          why: "Find the noun: <i>urbs</i>, feminine, the subject. “Fifth” changes like <i>magnus</i> to fit it: <b>quīnta</b>, with <b>-a</b> like <i>parva</i>." },
        { id: "c15-ord-6", type: "choice", shuffle: true,
          prompt: "Which word means “sixth”?",
          options: forms(["sextus","sex","septimus","sēdecim"]), answer: "sextus",
          whyNot: {
            "sex": "<i>Sex</i> is six, VI: it counts. “Sixth” gives the place.",
            "septimus": "<i>Septimus</i> is “seventh”, like <i>septem</i>, seven.",
            "sēdecim": "<i>Sēdecim</i> is sixteen, XVI: <i>sē-</i> for six and <i>-decim</i>, ten. It counts."
          },
          clues: [
            { say: "<i>-decim</i> adds ten.", eliminates: "sēdecim" },
            { say: "<i>Septem</i> is seven.", eliminates: "septimus" }
          ],
          why: "<b>Sextus</b> is “sixth”, the place in a row: <i>sex</i> with <i>-tus</i>. <i>Sex</i>, six, only counts." },
        { id: "c15-ord-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>seventh</u> king was a tyrant.”" + GAP_PROMPT,
          words: [T(NUM("Septimus", "nom", "septimus", "rēx")), n("rēx", "nom", "rēx"), PR(n("tyrannus", "pred", "tyrannus"), "rēx", "was"), P(v("erat", "sum", "was"), ".")],
          translation: "The <b>seventh</b> king was a tyrant.",
          options: forms(["Septimus","Septem","Sextus","Septendecim"]), answer: "Septimus",
          whyNot: {
            "Septem": "<i>Septem</i> is seven, VII: seven kings would need <i>erant</i>. One king was.",
            "Sextus": "<i>Sextus</i> is “sixth”, from <i>sex</i>, six. Seventh comes from <i>septem</i>, seven.",
            "Septendecim": "<i>Septendecim</i> is seventeen, XVII: <i>septen-</i> and <i>-decim</i>, seven and ten. It counts."
          },
          clues: [
            { say: "<i>-decim</i> adds ten.", eliminates: "Septendecim" },
            { say: "Seventh, not sixth.", eliminates: "Sextus" }
          ],
          why: "One king, the seventh in a row: a place, not a count. “Seventh” changes like <i>magnus</i>; with <i>rēx</i>, the subject: <b>septimus</b>, like <i>magnus rēx</i>." },
        { id: "c15-ord-8", type: "choice", shuffle: true,
          prompt: "Which word means “eighth”?",
          options: forms(["octāvus","octō","nōnus","duodēvīgintī"]), answer: "octāvus",
          whyNot: {
            "octō": "<i>Octō</i> is eight, VIII: it counts. “Eighth” gives the place.",
            "nōnus": "<i>Nōnus</i> is “ninth”, one more: think of <i>novem</i>, nine. Eighth begins like <i>octō</i>.",
            "duodēvīgintī": "<i>Duodēvīgintī</i> is eighteen, XVIII: two from twenty."
          },
          clues: [
            { say: "<i>Vīgintī</i> is in it: near twenty.", eliminates: "duodēvīgintī" },
            { say: "<i>Nōnus</i> is the ninth.", eliminates: "nōnus" }
          ],
          why: "<b>Octāvus</b> is “eighth”: an octave is the eighth note up. It gives the place in a row; <i>octō</i>, eight, counts." },
        { id: "c15-ord-9", type: "choice", shuffle: true,
          prompt: "Which word means “ninth”?",
          options: forms(["nōnus","novem","novus","decimus"]), answer: "nōnus",
          whyNot: {
            "novem": "<i>Novem</i> is nine, IX: it counts. “Ninth” gives the place.",
            "novus": "<i>Novus</i> is “new”: it looks like <i>nōnus</i>, but is no number.",
            "decimus": "<i>Decimus</i> is “tenth”, like <i>decem</i>, ten. Ninth is one less."
          },
          clues: [
            { say: "<i>Novus</i> means “new”.", eliminates: "novus" },
            { say: "<i>Decem</i> is ten.", eliminates: "decimus" }
          ],
          why: "<b>Nōnus</b> is “ninth”, as in <i>nōnā hōrā</i>, “at the ninth hour”. It gives the place in a row; <i>novem</i>, nine, counts." },
        { id: "c15-ord-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor sees the <u>tenth</u> city.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), T(NUM("decimam", "acc", "decimus", "urbem")), n("urbem", "acc", "urbs"), P(v("videt", "videō", "sees"), ".")],
          translation: "The sailor sees the <b>tenth</b> city.",
          options: forms(["decimam","decem","decimum","decima"]), answer: "decimam",
          whyNot: {
            "decem": "<i>Decem</i> is ten, X: it counts. The English says “the tenth”.",
            "decimum": "<i>Decimum</i> ends in <b>-um</b>: masculine or neuter, like <i>magnum</i>. <i>Urbs</i> is feminine.",
            "decima": "<i>Decima</i> ends in <b>-a</b>: a feminine subject form, or a neuter plural. <i>Urbem</i>, with <b>-em</b>, is one feminine object."
          },
          clues: [
            { say: "<i>Urbs</i> is feminine.", eliminates: "decimum" },
            { say: "The city is seen: the object.", eliminates: "decima" }
          ],
          why: "Find the noun: <i>urbem</i>, feminine, the object. “Tenth” changes like <i>magnus</i> to fit it: <b>decimam</b>, like <i>magnam urbem</i>." },
        { id: "c15-ord-11", type: "choice", shuffle: true,
          prompt: "Which word means “eleventh”?",
          options: forms(["ūndecimus","ūndecim","duodecimus","decimus"]), answer: "ūndecimus",
          whyNot: {
            "ūndecim": "<i>Ūndecim</i> is eleven, XI: it counts. “Eleventh” gives the place.",
            "duodecimus": "<i>Duodecimus</i> is “twelfth”: <i>duo</i> is in it.",
            "decimus": "<i>Decimus</i> is “tenth”. Eleventh is one more."
          },
          clues: [
            { say: "<i>Duo</i> is in it: twelfth.", eliminates: "duodecimus" },
            { say: "<i>Decimus</i> is the tenth.", eliminates: "decimus" }
          ],
          why: "<b>Ūndecimus</b> is “eleventh”: <i>ūn-</i> and <i>decimus</i>. <i>Ūndecim</i> counts eleven." },
        { id: "c15-ord-12", type: "choice", shuffle: true,
          prompt: "Which word means “twelfth”?",
          options: forms(["duodecimus","duodecim","secundus","ūndecimus"]), answer: "duodecimus",
          whyNot: {
            "duodecim": "<i>Duodecim</i> is twelve, XII: it counts. “Twelfth” gives the place.",
            "secundus": "<i>Secundus</i> is “second”. Twelfth is ten more.",
            "ūndecimus": "<i>Ūndecimus</i> is “eleventh”: <i>ūn-</i> is one."
          },
          clues: [
            { say: "<i>Secundus</i> is the second.", eliminates: "secundus" },
            { say: "<i>Ūn-</i> says one: eleventh.", eliminates: "ūndecimus" }
          ],
          why: "<b>Duodecimus</b> is “twelfth”: <i>duo</i> and <i>decimus</i>. <i>Duodecim</i> counts twelve." },
        { id: "c15-ord-13", type: "choice", shuffle: true,
          prompt: "<i>Vīgintī</i> counts twenty. Which word means “twentieth”?",
          options: forms(["vīcēsimus","decimus","duodecimus","vīgintī ūnus"]), answer: "vīcēsimus",
          whyNot: {
            "decimus": "<i>Decimus</i> is “tenth”. Twentieth is ten more.",
            "duodecimus": "<i>Duodecimus</i> is “twelfth”, from <i>duo</i> and <i>decimus</i>. Twentieth comes from twenty, <i>vīgintī</i>.",
            "vīgintī ūnus": "<i>Vīgintī ūnus</i> is twenty-one, XXI: two words that count. “Twentieth” is one word for a place."
          },
          clues: [
            { say: "Two words that count: twenty-one.", eliminates: "vīgintī ūnus" },
            { say: "<i>Decimus</i> is the tenth.", eliminates: "decimus" }
          ],
          why: "<b>Vīcēsimus</b> is “twentieth”: <i>vī-</i> as in <i>vīgintī</i>, and <i>-imus</i> like <i>decimus</i>. It gives the place in a row." },
        { id: "c15-ord-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmer sees <u>five</u> clouds.”" + GAP_PROMPT,
          words: [n("Agricola", "nom", "agricola"), T(NUM("quīnque", "acc", "quīnque", "nūbēs")), n("nūbēs", "acc", "nūbēs"), P(v("videt", "videō", "sees"), ".")],
          translation: "The farmer sees <b>five</b> clouds.",
          options: forms(["quīnque","quīntam","quīntus","quattuor"]), answer: "quīnque",
          whyNot: {
            "quīntam": "<i>Quīntam</i> is “fifth”, a place, for one feminine object. The English counts five clouds.",
            "quīntus": "<i>Quīntus</i> is “fifth”, a place, and a masculine subject form. The clouds are counted: the object.",
            "quattuor": "<i>Quattuor</i> is four, IV. The English says five."
          },
          clues: [
            { say: "Five, not four.", eliminates: "quattuor" },
            { say: "The clouds are the object.", eliminates: "quīntus" }
          ],
          why: "Ask: a count or a place? The clouds are counted, five of them: <b>quīnque</b>, V. From <i>quattuor</i> to <i>centum</i> each counting word has one form." },
        { id: "c15-ord-15", type: "choice", shuffle: true,
          prompt: "Which word means “hundredth”?",
          options: forms(["centēsimus","centum","mīllēsimus","decimus"]), answer: "centēsimus",
          whyNot: {
            "centum": "<i>Centum</i> is a hundred, C: it counts. “Hundredth” gives the place.",
            "mīllēsimus": "<i>Mīllēsimus</i> is “thousandth”, like <i>mīlle</i>.",
            "decimus": "<i>Decimus</i> is “tenth”, like <i>decem</i>."
          },
          clues: [
            { say: "<i>Decem</i> is ten.", eliminates: "decimus" },
            { say: "<i>Mīlle</i> is a thousand.", eliminates: "mīllēsimus" }
          ],
          why: "<b>Centēsimus</b> is “hundredth”, the place in a row: a cent is one hundredth of a dollar. <i>Centum</i>, a hundred, counts." },
        { id: "c15-ord-16", type: "choice", shuffle: true,
          prompt: "Which word means “thousandth”?",
          options: forms(["mīllēsimus","mīlle","centēsimus","decimus"]), answer: "mīllēsimus",
          whyNot: {
            "mīlle": "<i>Mīlle</i> is a thousand, M: it counts. “Thousandth” gives the place.",
            "centēsimus": "<i>Centēsimus</i> is “hundredth”, like <i>centum</i>.",
            "decimus": "<i>Decimus</i> is “tenth”, like <i>decem</i>."
          },
          clues: [
            { say: "<i>Decem</i> is ten.", eliminates: "decimus" },
            { say: "<i>Centum</i> is a hundred.", eliminates: "centēsimus" }
          ],
          why: "<b>Mīllēsimus</b> is “thousandth”, the place in a row: a millimeter is a thousandth of a meter. <i>Mīlle</i> counts a thousand." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c15-whole", n: 6, title: "Part of a Whole: pars urbis",
      blurb: "Part of what? The whole stands in the genitive.",
      briefing: [
        { mood: "wave",
          say: "“Part of the city”: the city is the whole, and Latin puts the whole in the genitive: <i>pars urbis</i>." },
        { mood: "point",
          say: "<i>Nēmō</i>, <i>nihil</i> and <i>satis</i> do the same: <i>nēmō amīcōrum</i>, “none of the friends”; <i>satis pecūniae</i>, “enough money”." },
        { mood: "think", show: "recap",
          say: "After a counting word like <i>trēs</i>, Latin says “of” another way: <i>ex</i> or <i>dē</i> and the ablative. <i>Trēs ex amīcīs</i>." },
        { mood: "point",
          say: "With no <i>ex</i> or <i>dē</i>, a counting word like <i>trēs</i> just stands beside its noun, in the same case: <i>trēs amīcī</i>, “three friends”." },
        { mood: "search",
          say: "Let’s find the whole, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "whole", text: "pars urbis, part of the city; nēmō amīcōrum" },
          { k: "whole", text: "satis pecūniae, nihil temporis: enough money, no time" },
          { k: "abl", text: "trēs ex amīcīs, ūnus dē cīvibus: “of” after a number" }
        ]
      },
      questions: [
        { id: "c15-whole-1", type: "choice", shuffle: true, gap: true,
          prompt: "“A large part <u>of the citizens</u> praises the king.”" + GAP_PROMPT,
          words: [A(n("Magna", "nom", "magnus"), "pars"), n("pars", "nom", "pars"), T(n("cīvium", "whole", "cīvis")), n("rēgem", "acc", "rēx"), P(v("laudat", "laudō", "praises"), ".")],
          translation: "A large part <b>of the citizens</b> praises the king.",
          options: forms(["cīvium","cīvēs","cīvibus","cīvis"]), answer: "cīvium",
          whyNot: {
            "cīvēs": "<i>Cīvēs</i> is the subject or object form. <i>Pars</i> is the subject, <i>rēgem</i> the object.",
            "cīvibus": "<i>Cīvibus</i> is “to the citizens”, or the ablative, as in <i>cum cīvibus</i>. The English says “of the citizens”.",
            "cīvis": "<i>Cīvis</i> is one citizen: the subject form, or “of the citizen”. The English says citizens."
          },
          clues: [
            { say: "Citizens: more than one.", eliminates: "cīvis" },
            { say: "Nothing is given to the citizens.", eliminates: "cīvibus" }
          ],
          why: "Ask: part of what? Of the citizens, the whole. After a word for a part like <i>pars</i>, the whole stands in the genitive: <b>cīvium</b>, with <b>-ium</b>." },
        { id: "c15-whole-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The king gives part <u>of the field</u> to the farmer.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("partem", "acc", "pars"), T(n("agrī", "whole", "ager")), n("agricolae", "dat", "agricola"), P(v("dat", "dō", "gives"), ".")],
          translation: "The king gives part <b>of the field</b> to the farmer.",
          options: forms(["agrī","agrum","agrō","ager"]), answer: "agrī",
          whyNot: {
            "agrum": "<i>Agrum</i> is the object form. The object is <i>partem</i>, the part.",
            "agrō": "<i>Agrō</i> is the dative or ablative, “to” or “with” the field. The English says “of the field”.",
            "ager": "<i>Ager</i> is the subject form, like <i>puer</i>. The subject is <i>rēx</i>, and the field is the whole."
          },
          clues: [
            { say: "The king is the subject.", eliminates: "ager" },
            { say: "The object is <i>partem</i>.", eliminates: "agrum" }
          ],
          why: "Ask: part of what? Of the field, the whole. After <i>partem</i>, a part, the whole stands in the genitive: <b>agrī</b>, “of the field”." },
        { id: "c15-whole-3", type: "choice", shuffle: true, gap: true,
          prompt: "“None <u>of the friends</u> comes today.”" + GAP_PROMPT,
          words: [pr("Nēmō", "nom", "nēmō", "no one"), T(n("amīcōrum", "whole", "amīcus")), HODIE(), P(v("venit", "veniō", "comes"), ".")],
          translation: "None <b>of the friends</b> comes today.",
          options: forms(["amīcōrum","amīcōs","amīcīs","amīcum"]), answer: "amīcōrum",
          whyNot: {
            "amīcōs": "<i>Amīcōs</i> is the object form, with <b>-ōs</b>. <i>Venit</i>, “comes”, takes no object.",
            "amīcīs": "<i>Amīcīs</i> is “to the friends”, or the ablative, as in <i>cum amīcīs</i>. The English says “of the friends”.",
            "amīcum": "<i>Amīcum</i> is one friend, as the object. The English says “of the friends”."
          },
          clues: [
            { say: "Friends: more than one.", eliminates: "amīcum" },
            { say: "Nothing here takes an object.", eliminates: "amīcōs" }
          ],
          why: "<i>Nēmō</i>, “no one”, names a part of a whole: none of all the friends. The whole is genitive: <b>amīcōrum</b>." },
        { id: "c15-whole-4", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puer", "nom", "puer"), pr("nihil", "acc", "nihil", "nothing"), T(n("pecūniae", "whole", "pecūnia")), P(v("habet", "habeō", "has"), ".")],
          translation: "The boy has no <b>money</b>.",
          options: cases(["gen","acc","dat","nom"]), answer: "gen",
          whyNot: {
            acc: "The object form would be <i>pecūniam</i>, with <b>-am</b>. After <i>nihil</i>, Latin says “nothing of money”: <i>pecūniae</i>.",
            dat: "<i>Pecūniae</i> can be the dative, but nothing is given to the money.",
            nom: "<i>Pecūniae</i> can be the plural’s subject form, but <i>puer</i> is the subject."
          },
          clues: [
            { say: "<i>Puer</i> is the subject.", eliminates: "nom" },
            { say: "Nothing is given to the money.", eliminates: "dat" }
          ],
          why: "Look at the word before it: <i>nihil</i>, an amount. After <i>nihil</i>, as after <i>pars</i>, the whole stands in the <b>genitive</b>: “nothing of money”." },
        { id: "c15-whole-5", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Nautae", "nom", "nauta"), pr("satis", "acc", "satis", "enough"), T(n("aquae", "whole", "aqua")), P(v("habent", "habeō", "have"), ".")],
          translation: "The sailors have <b>enough water</b>.",
          options: opts(["whole","means","accomp","dat"]), answer: "whole",
          whyNot: {
            means: "A tool would be <i>aquā</i>, in the ablative. <i>Aquae</i> is no ablative.",
            accomp: "A companion needs <i>cum</i> and a person. Water is neither.",
            dat: "<i>Aquae</i> can be the dative, but nothing is given to the water."
          },
          clues: [
            { say: "No <i>cum</i>, and water is no person.", eliminates: "accomp" },
            { say: "Nothing is given to the water.", eliminates: "dat" }
          ],
          why: "Latin says “enough of water”: <i>satis</i> names an amount, and the whole stands in the genitive. That is the <b>genitive of the whole</b>." },
        { id: "c15-whole-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [pr("Quid", "acc", "quid", "what"), T(n("cōnsiliī", "whole", "cōnsilium")), P(v("habēs", "habeō", "you (sg.) have"), "?")],
          translation: "What <b>plan</b> do you (sg.) have?",
          options: cases(["gen","acc","nom","dat"]), answer: "gen",
          whyNot: {
            acc: "Latin says “what of a plan?” The object form would be <i>cōnsilium</i>.",
            nom: "The subject form would be <i>cōnsilium</i>. The subject is “you (sg.)”, in <i>habēs</i>.",
            dat: "The dative would be <i>cōnsiliō</i>. Nothing is given here."
          },
          clues: [
            { say: "<i>Cōnsiliō</i> would be the dative.", eliminates: "dat" },
            { say: "The subject is in <i>habēs</i>: you (sg.).", eliminates: "nom" }
          ],
          why: "Look at the word before it: <i>quid</i>, “what?”, the object. After <i>quid</i>, as after <i>nihil</i>, the whole stands in the <b>genitive</b>: “what of a plan?”" },
        { id: "c15-whole-7", type: "choice", shuffle: true, gap: true,
          prompt: "“Three <u>of</u> the boys come.”" + GAP_PROMPT,
          words: [n("Trēs", "nom", "trēs"), T(EX()), AFTER(n("puerīs", "abl", "puer"), "ex"), P(v("veniunt", "veniō", "come"), ".")],
          translation: "Three <b>of</b> the boys come.",
          options: forms(["ex","cum","sine","ad"]), answer: "ex",
          whyNot: {
            "cum": "<i>Cum</i> is “with”: <i>trēs cum puerīs</i> would be three coming with the boys. The English says “of”.",
            "sine": "<i>Sine</i> is “without”: three would come without the boys. The English says “three of the boys”.",
            "ad": "<i>Ad</i> is “to” and takes the accusative, <i>puerōs</i>. Here stands <i>puerīs</i>, and the English says “of”."
          },
          clues: [
            { say: "<i>Ad</i> takes the accusative.", eliminates: "ad" },
            { say: "<i>Sine</i> means “without”.", eliminates: "sine" }
          ],
          why: "Look at the word before “of”: <i>trēs</i>, a counting word. After it, “of” is <b>ex</b> or <i>dē</i> with the ablative: <i>trēs ex puerīs</i>." },
        { id: "c15-whole-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Ūnus", "nom", "ūnus"), EX(), T(AFTER(n("nautīs", "abl", "nauta"), "ex")), n("nūbem", "acc", "nūbēs"), P(v("videt", "videō", "sees"), ".")],
          translation: "One <b>of the sailors</b> sees a cloud.",
          options: cases(["abl","gen","dat","acc"]), answer: "abl",
          whyNot: {
            gen: "After <i>ex</i> comes the ablative, though English says “of”. The genitive would be <i>nautārum</i>.",
            dat: "<i>Nautīs</i> can be the dative, but <i>ex</i> takes the ablative.",
            acc: "The object form would be <i>nautās</i>. The object is <i>nūbem</i>."
          },
          clues: [
            { say: "The object is <i>nūbem</i>.", eliminates: "acc" },
            { say: "<i>Ex</i> takes the ablative.", eliminates: "dat" }
          ],
          why: "Look at the little word before it: <i>ex</i>, which takes the <b>ablative</b>. After a counting word like <i>ūnus</i>, “of” is <i>ex</i> or <i>dē</i> with the ablative." },
        { id: "c15-whole-9", type: "choice", shuffle: true, gap: true,
          prompt: "“Five <u>of</u> the citizens flee.”" + GAP_PROMPT,
          words: [n("Quīnque", "nom", "quīnque"), T(DE()), AFTER(n("cīvibus", "abl", "cīvis"), "dē"), P(v("fugiunt", "fugiō", "flee"), ".")],
          translation: "Five <b>of</b> the citizens flee.",
          options: forms(["dē","cum","sine","prō"]), answer: "dē",
          whyNot: {
            "cum": "<i>Cum</i> is “with”: five would flee with the citizens. The English says “five of the citizens”.",
            "sine": "<i>Sine</i> is “without”: five would flee without the citizens. The English says “of”.",
            "prō": "<i>Prō</i> is “for” or “in front of”. No one acts for the citizens here: the English says “of”."
          },
          clues: [
            { say: "<i>Sine</i> means “without”.", eliminates: "sine" },
            { say: "<i>Prō</i> means “for”.", eliminates: "prō" }
          ],
          why: "Look at the word before “of”: <i>quīnque</i>, a counting word. After it, “of” is <i>ex</i> or <b>dē</b> with the ablative: <i>quīnque dē cīvibus</i>." },
        { id: "c15-whole-10", type: "choice", shuffle: true, gap: true,
          prompt: "“Three <u>friends</u> come.”" + GAP_PROMPT,
          words: [NUM("Trēs", "nom", "trēs", "amīcī"), T(n("amīcī", "nom", "amīcus")), P(v("veniunt", "veniō", "come"), ".")],
          translation: "Three <b>friends</b> come.",
          options: forms(["amīcī","amīcōs","amīcīs","amīcus"]), answer: "amīcī",
          whyNot: {
            "amīcōs": "<i>Amīcōs</i> is the object form. The friends come: the subject.",
            "amīcīs": "<i>Amīcīs</i> is the dative or ablative. “Three of the friends” would need <i>ex</i>: <i>trēs ex amīcīs</i>.",
            "amīcus": "<i>Amīcus</i> is one friend. <i>Trēs</i> and <i>veniunt</i> are plural."
          },
          clues: [
            { say: "<i>Trēs</i>: more than one.", eliminates: "amīcus" },
            { say: "The friends come: the subject.", eliminates: "amīcōs" }
          ],
          why: "Look before the gap: <i>trēs</i> alone, no <i>ex</i>. Then number and noun stand in the same case: the friends come, the subject: <i>trēs</i> <b>amīcī</b>." },
        { id: "c15-whole-11", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [A(n("Tertia", "nom", "tertius"), "pars"), n("pars", "nom", "pars"), T(n("urbis", "whole", "urbs")), PR(n("nova", "pred", "novus"), "pars", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The third part <b>of the city</b> is new.",
          options: opts(["whole","means","manner","nom"]), answer: "whole",
          whyNot: {
            means: "<i>Urbis</i>, “of the city”, is a genitive. A tool would stand in the ablative, and the city is no tool here.",
            manner: "Manner tells how something is done, as <i>cum cūrā</i>, “with care”. <i>Urbis</i> is the genitive of <i>urbs</i>.",
            nom: "<i>Pars</i> is the subject. <i>Urbis</i> says “of the city”."
          },
          clues: [
            { say: "<i>Pars</i> is the subject.", eliminates: "nom" },
            { say: "Nothing is done here: it is new.", eliminates: "manner" }
          ],
          why: "Part of what? Of the city, the whole: <i>pars urbis</i>. That is the <b>genitive of the whole</b>." },
        { id: "c15-whole-12", type: "choice", shuffle: true,
          prompt: "<i>Nēmō cīvium tyrannum amat.</i> What does <i>cīvium</i>, “of the citizens”, tell?",
          options: meanings([["whole", "The whole: all the citizens"], ["accomp", "A companion: with whom"], ["means", "The tool: with what"], ["acc", "The object: the one loved"]]), answer: "whole",
          whyNot: {
            accomp: "A companion needs <i>cum</i> and the ablative. <i>Cīvium</i> is a genitive.",
            means: "A tool is a thing, in the ablative. <i>Cīvium</i>, “of the citizens”, is a genitive, and citizens are no tool.",
            acc: "The one loved is <i>tyrannum</i>, the object. <i>Cīvium</i> is “of the citizens”."
          },
          clues: [
            { say: "No <i>cum</i> stands here.", eliminates: "accomp" },
            { say: "The tyrant is the one loved.", eliminates: "acc" }
          ],
          why: "<i>Nēmō</i> is a part, none; <b>cīvium</b> is the whole it is taken from, in the genitive." },
        { id: "c15-whole-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmer comes <u>with</u> six sons.”" + GAP_PROMPT,
          words: [n("Agricola", "nom", "agricola"), T(CUM()), NUM("sex", "abl", "sex", "fīliīs"), AFTER(n("fīliīs", "abl", "fīlius"), "cum"), P(v("venit", "veniō", "comes"), ".")],
          translation: "The farmer comes <b>with</b> six sons.",
          options: forms(["cum","ex","sine","ad"]), answer: "cum",
          whyNot: {
            "ex": "<i>Ex</i> says “out of” or “of”: “six of the sons”. The English says “with”.",
            "sine": "<i>Sine</i> is “without”: the farmer would come without his sons. The English says “with”.",
            "ad": "<i>Ad</i> is “to” and takes the accusative, <i>fīliōs</i>. Here stands <i>fīliīs</i>, and the English says “with”."
          },
          clues: [
            { say: "<i>Ad</i> takes the accusative.", eliminates: "ad" },
            { say: "<i>Sine</i> means “without”.", eliminates: "sine" }
          ],
          why: "With a person, “with” is <b>cum</b> and the ablative: the sons are his companions. <i>Ex</i> would say “out of” or “of”." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c15-time", n: 7, title: "When? No Preposition",
      blurb: "At that time, within one hour: the ablative alone.",
      briefing: [
        { mood: "wave",
          say: "When does it happen? “At that time”, “in that year”, “within one hour”." },
        { mood: "point",
          say: "Here Latin puts the time word in the ablative with no preposition: <i>eō tempore</i>, “at that time”." },
        { mood: "think", show: "recap",
          say: "<i>Prīmā hōrā</i>, “at the first hour”; <i>ūnā hōrā</i>, “within one hour”; <i>paucīs annīs</i>, “within a few years”." },
        { mood: "point",
          say: "English needs “at”, “in” or “within”. Latin lets the ending say it. This job is the ablative of time." },
        { mood: "search",
          say: "Let’s find out when, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "time", text: "eō tempore, at that time; prīmā hōrā, at the first hour" },
          { k: "time", text: "ūnā hōrā, within one hour; paucīs annīs, within a few years" },
          { k: "means", text: "verbīs, with words: a tool, not a time" }
        ]
      },
      questions: [
        { id: "c15-time-1", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>At that time</u> the king was holding the city.”" + GAP_PROMPT,
          words: [T(n("Eō tempore", "time", "tempus")), n("rēx", "nom", "rēx"), n("urbem", "acc", "urbs"), P(v("tenēbat", "teneō", "was holding"), ".")],
          translation: "<b>At that time</b> the king was holding the city.",
          options: forms(["Eō tempore","Id tempus","Eius temporis","Eō annō"]), answer: "Eō tempore",
          whyNot: {
            "Id tempus": "<i>Id tempus</i> is the subject or object form. But <i>rēx</i> is the subject and <i>urbem</i> the object.",
            "Eius temporis": "<i>Eius temporis</i> is the genitive, “of that time”. The English has no “of”: it says “at that time”.",
            "Eō annō": "<i>Eō annō</i> is the same case, but <i>annus</i> is “year”: “in that year”. The English names a time, <i>tempus</i>."
          },
          clues: [
            { say: "A time, not a year.", eliminates: "Eō annō" },
            { say: "No “of” in the English.", eliminates: "Eius temporis" }
          ],
          why: "Ask “when?”: at that time. Here a time word that says when stands in the ablative with no preposition: <b>eō tempore</b>. This ablative says “at”." },
        { id: "c15-time-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher calls the boys <u>at the first hour</u>.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), T(n("prīmā hōrā", "time", "hōra")), n("puerōs", "acc", "puer"), P(v("vocat", "vocō", "calls"), ".")],
          translation: "The teacher calls the boys <b>at the first hour</b>.",
          options: forms(["prīmā hōrā","prīmam hōram","prīmae hōrae","secundā hōrā"]), answer: "prīmā hōrā",
          whyNot: {
            "prīmam hōram": "<i>Prīmam hōram</i> is the accusative: with a time word it says how long, “for the first hour”, not “at”.",
            "prīmae hōrae": "<i>Prīmae hōrae</i> is “of” or “to the first hour”, or the subject form of several. None of these says “at”.",
            "secundā hōrā": "<i>Secundā hōrā</i> is the same case, but “at the second hour”. The English says the first."
          },
          clues: [
            { say: "The first hour, not the second.", eliminates: "secundā hōrā" },
            { say: "No “of” and no “to” here.", eliminates: "prīmae hōrae" }
          ],
          why: "Ask “when?”: at the first hour. Here a time word that says when stands in the ablative, with no preposition: <b>prīmā hōrā</b>. This ablative says “at”." },
        { id: "c15-time-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor will come <u>within one hour</u>.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), T(n("ūnā hōrā", "time", "hōra")), P(v("veniet", "veniō", "will come"), ".")],
          translation: "The sailor will come <b>within one hour</b>.",
          options: forms(["ūnā hōrā","ūnam hōram","ūnīus hōrae","duābus hōrīs"]), answer: "ūnā hōrā",
          whyNot: {
            "ūnam hōram": "<i>Ūnam hōram</i> is the accusative: with a time word it says how long, “for one hour”, not “within”.",
            "ūnīus hōrae": "<i>Ūnīus hōrae</i> is the genitive, “of one hour”: <i>ūnus</i> has <b>-īus</b> in the genitive. The English has no “of”.",
            "duābus hōrīs": "<i>Duābus hōrīs</i> is the same case, but two hours: “within two hours”. The English says one hour."
          },
          clues: [
            { say: "One hour, not two.", eliminates: "duābus hōrīs" },
            { say: "No “of” in the English.", eliminates: "ūnīus hōrae" }
          ],
          why: "Ask “within what time?”: within one hour. Here the time word stands in the ablative, alone: <b>ūnā hōrā</b>. This ablative says “within”." },
        { id: "c15-time-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The work <u>of the year</u> is great.”" + GAP_PROMPT,
          words: [n("Labor", "nom", "labor"), T(n("annī", "gen", "annus")), PR(n("magnus", "pred", "magnus"), "labor", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The work <b>of the year</b> is great.",
          options: forms(["annī","annō","annum","annus"]), answer: "annī",
          whyNot: {
            "annō": "<i>Annō</i> is the dative or ablative. Alone it would say when, “in the year”. The English says “of”.",
            "annum": "<i>Annum</i> is the object form. But <i>est</i> takes no object, and the English says “of the year”.",
            "annus": "<i>Annus</i> is the subject form, but <i>labor</i> is the subject. “Of the year” needs the genitive."
          },
          clues: [
            { say: "<i>Labor</i> is the subject.", eliminates: "annus" },
            { say: "Nothing here takes an object.", eliminates: "annum" }
          ],
          why: "Look for “of” in the English: “of the year” is the genitive, <b>annī</b>. A time word does not always say when: read the English." },
        { id: "c15-time-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet praises <u>that year</u>.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(n("eum annum", "acc", "annus")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The poet praises <b>that year</b>.",
          options: forms(["eum annum","eō annō","eius annī","is annus"]), answer: "eum annum",
          whyNot: {
            "eō annō": "<i>Eō annō</i> says “in that year”: then the praise has no object. The English praises the year.",
            "eius annī": "<i>Eius annī</i> is the genitive, “of that year”. The English has no “of”: the year is what he praises.",
            "is annus": "<i>Is annus</i> is the subject form, but <i>poēta</i> is the subject. The year is what he praises: the object."
          },
          clues: [
            { say: "The poet is the subject.", eliminates: "is annus" },
            { say: "No “of” in the English.", eliminates: "eius annī" }
          ],
          why: "Ask what the poet praises: that year. What gets the action stands in the object form: <b>eum annum</b>. A time word does not always say when." },
        { id: "c15-time-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [A(n("Tertiā", "abl", "tertius"), "hōrā"), T(n("hōrā", "time", "hōra")), n("magister", "nom", "magister"), P(v("venit", "veniō", "comes"), ".")],
          translation: "<b>At the third hour</b> the teacher comes.",
          options: cases(["abl","nom","acc","dat"]), answer: "abl",
          whyNot: {
            nom: "The subject form <i>hōra</i> has a short a, and <i>magister</i> is the subject.",
            acc: "The object form would be <i>hōram</i>, with <b>-m</b>. <i>Venit</i> has no object here, and the English says “at”.",
            dat: "The dative would be <i>hōrae</i>, “to the hour”. Nothing is given to the hour: the English says “at”."
          },
          clues: [
            { say: "<i>Hōram</i> would be the object form.", eliminates: "acc" },
            { say: "<i>Magister</i> is the subject.", eliminates: "nom" }
          ],
          why: "Read the ending: <i>hōrā</i> has a long <b>-ā</b>, the <b>ablative</b>. Here a time word in the ablative, with no preposition, says when: “at the third hour”." },
        { id: "c15-time-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [A(pr("Eō", "abl", "is", "that"), "tempore"), T(n("tempore", "time", "tempus")), n("nautae", "nom", "nauta"), n("mare", "acc", "mare"), P(v("timēbant", "timeō", "used to fear"), ".")],
          translation: "<b>At that time</b> the sailors used to fear the sea.",
          options: opts(["time","means","manner","acc"]), answer: "time",
          whyNot: {
            means: "A tool is a thing one uses. <i>Tempore</i> is a time word: it says when.",
            manner: "Manner tells how something is done, as in <i>cum cūrā</i>, “with care”. Here no <i>cum</i>, and <i>tempore</i> says when.",
            acc: "The object is <i>mare</i>, the sea. The object form of <i>tempus</i> is <i>tempus</i>; <i>tempore</i> is its ablative."
          },
          clues: [
            { say: "The sea is the object: <i>mare</i>.", eliminates: "acc" },
            { say: "No <i>cum</i>, and no way of doing.", eliminates: "manner" }
          ],
          why: "Ask what <i>eō tempore</i> answers: “when?” Here a time word in the ablative, with no preposition, says when: the <b>ablative of time</b>." },
        { id: "c15-time-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Discipulus", "nom", "discipulus"), n("verba", "acc", "verbum"), T(n("memoriā", "means", "memoria")), P(v("tenet", "teneō", "holds"), ".")],
          translation: "The student holds the words <b>by memory</b>.",
          options: opts(["means","time","accomp","dat"]), answer: "means",
          whyNot: {
            time: "Memory is no time word: it is what he holds them with.",
            accomp: "Accompaniment is a companion, a person, as in <i>cum amīcīs</i>. Here no <i>cum</i>, and memory is no person.",
            dat: "The dative would be <i>memoriae</i>, “to memory”. Nothing is given to memory here."
          },
          clues: [
            { say: "<i>Memoriae</i> would be the dative.", eliminates: "dat" },
            { say: "No <i>cum</i>, and memory is no person.", eliminates: "accomp" }
          ],
          why: "Ask “with what?”: memory is what he holds the words with. A thing used as a tool, in the ablative alone, is the <b>ablative of means</b>." },
        { id: "c15-time-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [NUM("Decem", "abl", "decem", "annīs"), T(n("annīs", "time", "annus")), n("puer", "nom", "puer"), PR(n("vir", "pred", "vir"), "puer", "will be"), P(v("erit", "sum", "will be"), ".")],
          translation: "<b>Within ten years</b> the boy will be a man.",
          options: opts(["time","means","accomp","nom"]), answer: "time",
          whyNot: {
            means: "Means is a tool, a thing one uses. Years are no tool: <i>decem annīs</i> says within what time.",
            accomp: "Accompaniment is a companion, a person, as in <i>cum amīcīs</i>. Here no <i>cum</i>, and years are no person.",
            nom: "<i>Puer</i> is the subject. <i>Annīs</i> ends in <b>-īs</b>, dative or ablative; here the ablative, a time."
          },
          clues: [
            { say: "<i>Puer</i> is the subject.", eliminates: "nom" },
            { say: "No <i>cum</i> stands here.", eliminates: "accomp" }
          ],
          why: "Ask “within what time?”: within ten years. Here a time word in the ablative, alone, says it: <i>decem annīs</i>. That is the <b>ablative of time</b>." },
        { id: "c15-time-10", type: "choice", shuffle: true,
          prompt: "<i>Agricola ūnō annō multōs agrōs habēbit.</i> What does <i>ūnō annō</i> tell?",
          options: meanings([["time", "When: within what time"], ["means", "The tool: with what"], ["accomp", "A companion: with whom"], ["nom", "The subject: who has them"]]), answer: "time",
          whyNot: {
            means: "A tool is a thing one uses, like <i>verbīs</i>, “with words”. A year is no tool: it says within what time.",
            accomp: "A companion is a person, with <i>cum</i>, as in <i>cum amīcīs</i>. Here no <i>cum</i>, and a year is no person.",
            nom: "<i>Agricola</i> is the subject, the one who has the fields. <i>Ūnō</i> is an ablative only."
          },
          clues: [
            { say: "No <i>cum</i> stands here.", eliminates: "accomp" },
            { say: "The farmer is the subject.", eliminates: "nom" }
          ],
          why: "Look for a preposition before <i>ūnō annō</i>: there is none. Here a time word in the ablative alone tells <b>when, or within what time</b>: “within one year”." },
        { id: "c15-time-11", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>That time</u> had great men.”" + GAP_PROMPT,
          words: [T(n("Id tempus", "nom", "tempus")), A(n("magnōs", "acc", "magnus"), "virōs"), n("virōs", "acc", "vir"), P(v("habuit", "habeō", "had"), ".")],
          translation: "<b>That time</b> had great men.",
          options: forms(["Id tempus","Eō tempore","Eius temporis","Eī temporī"]), answer: "Id tempus",
          whyNot: {
            "Eō tempore": "<i>Eō tempore</i> says “at that time”: then someone else has the men. The English makes the time the subject.",
            "Eius temporis": "<i>Eius temporis</i> is the genitive, “of that time”. The English has no “of”: the time is the subject.",
            "Eī temporī": "<i>Eī temporī</i> is the dative, “to that time”. Nothing is given to the time: it is the one that had the men."
          },
          clues: [
            { say: "Nothing is given to the time.", eliminates: "Eī temporī" },
            { say: "No “of” in the English.", eliminates: "Eius temporis" }
          ],
          why: "Ask what had the great men: that time. The subject stands in the subject form: <b>id tempus</b>. A time word does not always say when." },
        { id: "c15-time-12", type: "choice", shuffle: true, gap: true,
          prompt: "“We will have peace <u>within three years</u>.”" + GAP_PROMPT,
          words: [n("Pācem", "acc", "pāx"), T(n("tribus annīs", "time", "annus")), P(v("habēbimus", "habeō", "we will have"), ".")],
          translation: "We will have peace <b>within three years</b>.",
          options: forms(["tribus annīs","trēs annōs","trium annōrum","tertiō annō"]), answer: "tribus annīs",
          whyNot: {
            "trēs annōs": "<i>Trēs annōs</i> is the accusative: with a time word it says how long, “for three years”, not “within”.",
            "trium annōrum": "<i>Trium annōrum</i> is the genitive, “of three years”. The English has no “of”.",
            "tertiō annō": "<i>Tertiō annō</i> is the same case, but a place in a row: “in the third year”. The English counts three years."
          },
          clues: [
            { say: "No “of” in the English.", eliminates: "trium annōrum" },
            { say: "Three years, not the third.", eliminates: "tertiō annō" }
          ],
          why: "Ask “within what time?”: three years. Here a time word in the ablative, with no preposition, says it: <b>tribus annīs</b>, “within three years”." },
        { id: "c15-time-13", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>In the tenth year</u> the king conquered the city.”" + GAP_PROMPT,
          words: [T(n("Decimō annō", "time", "annus")), n("rēx", "nom", "rēx"), n("urbem", "acc", "urbs"), P(v("vīcit", "vincō", "conquered"), ".")],
          translation: "<b>In the tenth year</b> the king conquered the city.",
          options: forms(["Decimō annō","Decem annīs","Decimum annum","Decimī annī"]), answer: "Decimō annō",
          whyNot: {
            "Decem annīs": "<i>Decem</i> counts: “within ten years”. The English says the tenth year.",
            "Decimum annum": "<i>Decimum annum</i> is the accusative: with a time word it says how long, “for the tenth year”, not “in”.",
            "Decimī annī": "<i>Decimī annī</i> is “of the tenth year”, or the subject form of several. Here no “of”, and one year."
          },
          clues: [
            { say: "No “of” in the English.", eliminates: "Decimī annī" },
            { say: "The tenth year, not ten years.", eliminates: "Decem annīs" }
          ],
          why: "Ask “when?”: in the tenth year. Here a time word in the ablative, alone, says when: <b>decimō annō</b>. <i>Decimus</i> gives the place in a row." }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c15-words", n: 8, title: "Among Friends, and New Words",
      blurb: "inter, itaque, a storm and five verbs.",
      briefing: [
        { mood: "wave",
          say: "<i>Inter</i>, “between” or “among”, takes the accusative: <i>inter amīcōs</i>, “among friends”." },
        { mood: "point",
          say: "<i>Itaque</i> means “and so”: it tells what follows." },
        { mood: "think", show: "recap",
          say: "New words: <i>tempestās</i>, “storm”; <i>memoria</i>, “memory”; <i>miser</i>, “miserable, unfortunate”." },
        { mood: "point",
          say: "Five verbs: <i>exspectō</i>, “expect”; <i>timeō</i>, “fear”; <i>iaciō</i>, “throw”; <i>committō</i>, “entrust”; <i>ēiciō</i>, “throw out”." },
        { mood: "search",
          say: "Let’s go, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "acc", text: "inter amīcōs: between, among (+ accusative)" },
          { k: "verb", text: "timuī, I feared; iēcī, I threw" },
          { k: "verb", text: "commīsī, I entrusted; ēiēcī, I threw out" }
        ]
      },
      questions: [
        { id: "c15-words-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy stands <u>among</u> his friends.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), T(INTER()), AFTER(n("amīcōs", "acc", "amīcus"), "inter"), P(v("stat", "stō", "stands"), ".")],
          translation: "The boy stands <b>among</b> his friends.",
          options: forms(["inter","cum","sine","ab"]), answer: "inter",
          whyNot: {
            "cum": "<i>Cum</i> is “with”, and it takes the ablative. <i>Amīcōs</i> is accusative.",
            "sine": "<i>Sine</i> is “without”, and it takes the ablative. <i>Amīcōs</i> is accusative.",
            "ab": "<i>Ab</i> is “away from”, and it takes the ablative. <i>Amīcōs</i> is accusative."
          },
          clues: [
            { say: "He is not without friends.", eliminates: "sine" },
            { say: "<i>Amīcōs</i> is accusative: <i>cum</i> takes the ablative.", eliminates: "cum" }
          ],
          why: "Read the noun after the gap: <i>amīcōs</i>, accusative, and the English says “among”. <b>Inter</b>, “between” or “among”, takes the accusative." },
        { id: "c15-words-2", type: "choice", shuffle: true, gap: true,
          prompt: "“Italy is between two <u>seas</u>.”" + GAP_PROMPT,
          words: [n("Italia", "nom", "Italia"), INTER(), NUM("duo", "acc", "duo", "maria"), T(AFTER(n("maria", "acc", "mare"), "inter")), P(v("est", "sum", "is"), ".")],
          translation: "Italy is between two <b>seas</b>.",
          options: forms(["maria","maribus","marī","mare"]), answer: "maria",
          whyNot: {
            "maribus": "<i>Maribus</i> is the dative or ablative plural. After <i>inter</i> comes the accusative.",
            "marī": "<i>Marī</i> is one sea, the dative or ablative. After <i>inter</i> comes the accusative plural.",
            "mare": "<i>Mare</i> is one sea, the subject or object form. <i>Duo</i> asks for two seas: the plural."
          },
          clues: [
            { say: "<i>Duo</i> asks for more than one sea.", eliminates: "mare" },
            { say: "After <i>inter</i> comes the accusative.", eliminates: "maribus" }
          ],
          why: "Find the preposition: <i>inter</i> takes the accusative. Two seas are plural, and a neuter noun’s plural object form ends in <b>-a</b>: <b>maria</b>." },
        { id: "c15-words-3", type: "choice", shuffle: true,
          prompt: "Which word means “storm”? It can also mean a season.",
          options: forms(["tempestās, tempestātis","tempus, temporis","timor, timōris","lībertās, lībertātis"]), answer: "tempestās, tempestātis",
          whyNot: {
            "tempus, temporis": "<i>Tempus, temporis</i> is “time”. It begins alike, but it is another word.",
            "timor, timōris": "<i>Timor, timōris</i> is “fear”. A storm may bring it.",
            "lībertās, lībertātis": "<i>Lībertās, lībertātis</i> is “freedom”. It ends like <i>tempestās</i>."
          },
          clues: [
            { say: "<i>Lībertās</i> is “freedom”.", eliminates: "lībertās, lībertātis" },
            { say: "<i>Timor</i> is “fear”.", eliminates: "timor, timōris" }
          ],
          why: "Think of English “tempest”, a storm: <b>tempestās, tempestātis</b>. It can also mean “season”. It goes like <i>virtūs, virtūtis</i>." },
        { id: "c15-words-4", type: "choice", shuffle: true, gap: true,
          prompt: "“A great <u>storm</u> comes to Italy.”" + GAP_PROMPT,
          words: [A(n("Magna", "nom", "magnus"), "tempestās"), T(n("tempestās", "nom", "tempestās")), AD(), AFTER(n("Italiam", "acc", "Italia"), "ad"), P(v("venit", "veniō", "comes"), ".")],
          translation: "A great <b>storm</b> comes to Italy.",
          options: forms(["tempestās","tempus","tempestātem","tempestātis"]), answer: "tempestās",
          whyNot: {
            "tempus": "<i>Tempus</i> is “time”, a neuter word: it would need <i>magnum</i>.",
            "tempestātem": "<i>Tempestātem</i>, with <b>-em</b>, is the object form. The storm is the one that comes: the subject.",
            "tempestātis": "<i>Tempestātis</i> is “of the storm”. The English has no “of”."
          },
          clues: [
            { say: "No “of” in the English.", eliminates: "tempestātis" },
            { say: "The storm is the one that comes.", eliminates: "tempestātem" }
          ],
          why: "Ask who comes: the storm, the subject. A noun’s subject form is its first dictionary form: <b>tempestās</b>, feminine like <i>magna</i>." },
        { id: "c15-words-5", type: "choice", shuffle: true,
          prompt: "Which word means “memory”?",
          options: forms(["memoria","mora","fāma","sententia"]), answer: "memoria",
          whyNot: {
            "mora": "<i>Mora</i> is “delay”, another word that begins alike.",
            "fāma": "<i>Fāma</i> is “fame” or “rumor”, as English “fame” shows. Memory is <i>memoria</i>.",
            "sententia": "<i>Sententia</i> is “opinion”, what one thinks. Memory is <i>memoria</i>: hear “memory” in it."
          },
          clues: [
            { say: "<i>Sententia</i> is “opinion”.", eliminates: "sententia" },
            { say: "<i>Fāma</i> is “fame” or “rumor”.", eliminates: "fāma" }
          ],
          why: "Hear English “memory” in it: <b>memoria</b>, “memory”. It goes like <i>puella</i>. Do not mix it up with <i>mora</i>, “delay”." },
        { id: "c15-words-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The citizens <u>of Italy</u> love peace.”" + GAP_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), T(n("Italiae", "gen", "Italia")), n("pācem", "acc", "pāx"), P(v("amant", "amō", "love"), ".")],
          translation: "The citizens <b>of Italy</b> love peace.",
          options: forms(["Italiae","Italiam","Italiā","Asiae"]), answer: "Italiae",
          whyNot: {
            "Italiam": "<i>Italiam</i>, with <b>-am</b>, is the object form. <i>Pācem</i> is the object here, and the English says “of”.",
            "Italiā": "<i>Italiā</i> is the ablative, as in <i>in Italiā</i>, “in Italy”. The English says “of”.",
            "Asiae": "<i>Asiae</i> is “of Asia”. The English names Italy."
          },
          clues: [
            { say: "The English names Italy.", eliminates: "Asiae" },
            { say: "<i>Pācem</i> is the object.", eliminates: "Italiam" }
          ],
          why: "Look for “of” in the English: “of Italy”. <i>Italia</i> goes like <i>puella</i>, and its genitive ends in <b>-ae</b>: <b>Italiae</b>." },
        { id: "c15-words-7", type: "choice", shuffle: true,
          prompt: "Which word means “miserable” or “unfortunate”?",
          options: forms(["miser","malus","līber","avārus"]), answer: "miser",
          whyNot: {
            "malus": "<i>Malus</i> is “bad”. An unfortunate person is not a bad one: that is <i>miser</i>, as in “misery”.",
            "līber": "<i>Līber</i> is “free”. It ends like <i>miser</i>.",
            "avārus": "<i>Avārus</i> is “greedy”, as in English “avarice”. “Unfortunate” is <i>miser</i>."
          },
          clues: [
            { say: "<i>Avārus</i> is “greedy”.", eliminates: "avārus" },
            { say: "<i>Līber</i> is “free”.", eliminates: "līber" }
          ],
          why: "Hear English “miserable” in it: <b>miser, misera, miserum</b>, “miserable, unfortunate”. It keeps its <b>-e-</b>, like <i>līber</i>: <i>miserī</i>." },
        { id: "c15-words-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen helps the <u>unfortunate</u> sailors.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), T(A(n("miserōs", "acc", "miser"), "nautās")), n("nautās", "acc", "nauta"), P(v("iuvat", "iuvō", "helps"), ".")],
          translation: "The queen helps the <b>unfortunate</b> sailors.",
          options: forms(["miserōs","miserās","miserī","miserum"]), answer: "miserōs",
          whyNot: {
            "miserās": "<i>Miserās</i> is feminine. A sailor is masculine, though <i>nautās</i> ends in <b>-ās</b>.",
            "miserī": "<i>Miserī</i> is the subject form plural or “of the unfortunate one”. The sailors are the object.",
            "miserum": "<i>Miserum</i> describes one. <i>Nautās</i> is more than one, so the word needs a plural ending."
          },
          clues: [
            { say: "<i>Nautās</i> is plural.", eliminates: "miserum" },
            { say: "The sailors are the object here.", eliminates: "miserī" }
          ],
          why: "Find the noun: <i>nautās</i>, the object, plural, and masculine though it ends in <b>-ās</b>. The describing word copies that: <b>miserōs</b>." },
        { id: "c15-words-9", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>And so</u> the king praises the consul.”" + GAP_PROMPT,
          words: [T(ITAQUE(true)), n("rēx", "nom", "rēx"), n("cōnsulem", "acc", "cōnsul"), P(v("laudat", "laudō", "praises"), ".")],
          translation: "<b>And so</b> the king praises the consul.",
          options: forms(["Itaque","Nam","Sed","Numquam"]), answer: "Itaque",
          whyNot: {
            "Nam": "<i>Nam</i> is “for”: it gives a reason. <i>Itaque</i> tells what follows.",
            "Sed": "<i>Sed</i> is “but”: it sets something against what came before. The English says “and so”.",
            "Numquam": "<i>Numquam</i> is “never”, but the king does praise the consul. The English says “and so”."
          },
          clues: [
            { say: "The king does praise him.", eliminates: "Numquam" },
            { say: "<i>Sed</i> is “but”.", eliminates: "Sed" }
          ],
          why: "<b>Itaque</b>, “and so”, tells what follows from the sentence before. It stands first in its sentence, as here." },
        { id: "c15-words-10", type: "choice", shuffle: true,
          prompt: "What does <i>timet</i> mean?",
          options: meanings([["pres.3s","he / she / it fears"],["pres.3s/terreo","he / she / it frightens"],["pres.3s/teneo","he / she / it holds"],["pres.3s/vito","he / she / it avoids"]]), answer: "pres.3s",
          whyNot: {
            "pres.3s/terreo": "“He / she / it frightens” is <i>terret</i>, from <i>terreō</i>: there the fear goes the other way.",
            "pres.3s/teneo": "“He / she / it holds” is <i>tenet</i>, from <i>teneō</i>. Look at the letters: <i>timet</i> has <b>tim-</b>.",
            "pres.3s/vito": "“He / she / it avoids” is <i>vītat</i>, from <i>vītō</i>. <i>Timet</i> has <b>tim-</b>, of <i>timeō</i>, “fear”."
          },
          clues: [
            { say: "“Avoids” is <i>vītat</i>.", eliminates: "pres.3s/vito" },
            { say: "“Holds” is <i>tenet</i>.", eliminates: "pres.3s/teneo" }
          ],
          why: "Look at the letters: <b>tim-</b> is from <i>timeō, timēre</i>, “fear”. Its <b>-t</b> is “he / she / it”: <b>timet</b>, “he / she / it fears”." },
        { id: "c15-words-11", type: "choice", shuffle: true,
          prompt: "What does <i>exspectat</i> mean?",
          options: meanings([["pres.3s","he / she / it expects"],["pres.3s/video","he / she / it sees"],["pres.3s/maneo","he / she / it remains"],["pres.3s/voco","he / she / it calls"]]), answer: "pres.3s",
          whyNot: {
            "pres.3s/video": "“He / she / it sees” is <i>videt</i>, from <i>videō</i>. <i>Exspectat</i> sounds like English “expect”.",
            "pres.3s/maneo": "“He / she / it remains” is <i>manet</i>, from <i>maneō</i>. <i>Exspectat</i> sounds like English “expect”.",
            "pres.3s/voco": "“He / she / it calls” is <i>vocat</i>, from <i>vocō</i>. <i>Exspectat</i> sounds like English “expect”."
          },
          clues: [
            { say: "“Calls” is <i>vocat</i>.", eliminates: "pres.3s/voco" },
            { say: "“Sees” is <i>videt</i>.", eliminates: "pres.3s/video" }
          ],
          why: "Look at the letters: <b>exspect-</b> is from <i>exspectō, exspectāre</i>, “expect”: hear English “expect” in it. Its <b>-t</b> is “he / she / it”: <b>exspectat</b>." },
        { id: "c15-words-12", type: "choice", shuffle: true,
          prompt: "<i>Committō, committere</i>: which is its third part, “I entrusted”?",
          options: forms(["commīsī","mīsī","āmīsī","cōnservāvī"]), answer: "commīsī",
          whyNot: {
            "mīsī": "<i>Mīsī</i> is “I sent”, from <i>mittō</i>. It has the same root, but no <i>com-</i> in front.",
            "āmīsī": "<i>Āmīsī</i> is “I lost”, from <i>āmittō</i>: <b>ā-</b> in front, not <b>com-</b>.",
            "cōnservāvī": "<i>Cōnservāvī</i> is “I preserved”, from <i>cōnservō</i>. It begins alike, but <i>committō</i> is built on <i>mittō</i>."
          },
          clues: [
            { say: "<i>Cōnservāvī</i> is “I preserved”.", eliminates: "cōnservāvī" },
            { say: "<i>Āmīsī</i> is “I lost”.", eliminates: "āmīsī" }
          ],
          why: "<i>Committō</i> goes like <i>mittō, mīsī</i>, with <b>com-</b> in front: <b>commīsī</b>, “I entrusted”." },
        { id: "c15-words-13", type: "choice", shuffle: true,
          prompt: "<i>Iaciō, iacere</i>: which is its third part, “I threw”?",
          options: forms(["iēcī","fēcī","cēpī","iūnxī"]), answer: "iēcī",
          whyNot: {
            "fēcī": "<i>Fēcī</i> is “I made”, from <i>faciō</i>: the same pattern on another stem.",
            "cēpī": "<i>Cēpī</i> is “I took”, from <i>capiō</i>: the same pattern, but <i>iaciō</i> begins with <b>i-</b>.",
            "iūnxī": "<i>Iūnxī</i> is “I joined”, from <i>iungō</i>. It begins with <i>i-</i> too, but <i>iaciō</i> goes like <i>faciō</i>."
          },
          clues: [
            { say: "<i>Iūnxī</i> is “I joined”.", eliminates: "iūnxī" },
            { say: "<i>Cēpī</i> is “I took”.", eliminates: "cēpī" }
          ],
          why: "<i>Iaciō</i> goes like <i>faciō, fēcī</i> and <i>capiō, cēpī</i>: <i>iac-</i> becomes <b>iēc-</b>. So <b>iēcī</b>, “I threw”." },
        { id: "c15-words-14", type: "choice", shuffle: true,
          prompt: "<i>Timeō, timēre</i>: which is its third part, “I feared”?",
          options: forms(["timuī","terruī","tenuī","tolerāvī"]), answer: "timuī",
          whyNot: {
            "terruī": "<i>Terruī</i> is “I frightened”, from <i>terreō</i>: the fear goes the other way. “I feared” comes from <i>timeō</i>.",
            "tenuī": "<i>Tenuī</i> is “I held”, from <i>teneō</i>: the same <b>-uī</b> on another stem.",
            "tolerāvī": "<i>Tolerāvī</i> is “I endured”, from <i>tolerō</i>, with the <b>-āvī</b> of the first family. <i>Timeō</i> has <b>-ēre</b>."
          },
          clues: [
            { say: "<i>Tolerāvī</i> is “I endured”.", eliminates: "tolerāvī" },
            { say: "<i>Terruī</i> is “I frightened”.", eliminates: "terruī" }
          ],
          why: "<i>Timeō</i> has <b>-uī</b>, like <i>moneō, monuī</i> and <i>teneō, tenuī</i>: <b>timuī</b>, “I feared”." },
        { id: "c15-words-15", type: "choice", shuffle: true,
          prompt: "<i>Exspectō, exspectāre</i>: which is its third part, “I expected”?",
          options: forms(["exspectāvī","errāvī","ēiēcī","creāvī"]), answer: "exspectāvī",
          whyNot: {
            "errāvī": "<i>Errāvī</i> is “I wandered”, from <i>errō</i>: the same <b>-āvī</b> on another stem.",
            "ēiēcī": "<i>Ēiēcī</i> is “I threw out”, from <i>ēiciō</i>. <i>Exspectō</i> has <b>-āre</b>, and almost every such verb has <b>-āvī</b>.",
            "creāvī": "<i>Creāvī</i> is “I created”, from <i>creō</i>: the right <b>-āvī</b>, but on another stem."
          },
          clues: [
            { say: "<i>Creāvī</i> is “I created”.", eliminates: "creāvī" },
            { say: "<i>Ēiēcī</i> is “I threw out”.", eliminates: "ēiēcī" }
          ],
          why: "Read the second part: <i>exspectāre</i>, with <b>-āre</b>. Almost every verb of the first family has <b>-āvī</b>: <b>exspectāvī</b>, “I expected”." },
        { id: "c15-words-16", type: "choice", shuffle: true,
          prompt: "<i>Ēiciō, ēicere</i>: which is its third part, “I threw out”?",
          options: forms(["ēiēcī","iēcī","ēgī","exspectāvī"]), answer: "ēiēcī",
          whyNot: {
            "iēcī": "<i>Iēcī</i> is “I threw”, from <i>iaciō</i>. It has no <i>ē-</i> in front.",
            "ēgī": "<i>Ēgī</i> is “I drove”, from <i>agō</i>. It begins with <i>ē-</i> too, but <i>ēiciō</i> is built on <i>iaciō</i>.",
            "exspectāvī": "<i>Exspectāvī</i> is “I expected”, from <i>exspectō</i>, with <b>-āre</b>. <i>Ēiciō</i> takes <i>iaciō</i>’s third part with <i>ē-</i> in front."
          },
          clues: [
            { say: "<i>Exspectāvī</i> is “I expected”.", eliminates: "exspectāvī" },
            { say: "<i>Ēgī</i> is “I drove”.", eliminates: "ēgī" }
          ],
          why: "<i>Ēiciō</i> is built on <i>iaciō</i>, and its third part is <i>iēcī</i> with <b>ē-</b>, “out”, in front: <b>ēiēcī</b>, “I threw out”." }
      ]
    },
    /* ============================ FILE 9 ============================ */
    {
      id: "c15-final", n: 9, title: "Final Files: Chapter 15", notebook: "c15-tres",
      blurb: "Everything of chapter 15 in one file.",
      briefing: [
        { mood: "wave",
          say: "The last file of chapter 15. Three things to keep in mind." },
        { mood: "point", point: "notebook", chart: "c15-tres",
          say: "Counting words: <i>ūnus</i>, <i>duo</i> and <i>trēs</i> change to fit their noun; <i>mīlia</i> is a noun: <i>tria mīlia nautārum</i>." },
        { mood: "think", show: "recap",
          say: "“Of”: the whole stands in the genitive, <i>pars urbis</i>; after <i>trēs</i> and the like, <i>ex</i> or <i>dē</i>: <i>trēs ex amīcīs</i>." },
        { mood: "point",
          say: "When: a time word in the ablative, alone: <i>eō tempore</i>, <i>ūnā hōrā</i>." },
        { mood: "search",
          say: "Let’s close the case, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "whole", text: "pars urbis; tria mīlia nautārum" },
          { k: "abl", text: "trēs ex amīcīs: “of” after a counting word like trēs" },
          { k: "time", text: "eō tempore, ūnā hōrā: no preposition" }
        ]
      },
      questions: [
        { id: "c15-fin-1", type: "choice", shuffle: true, gap: true,
          prompt: "“Rome had <u>seven</u> kings.”" + GAP_PROMPT,
          words: [n("Rōma", "nom", "Rōma"), T(NUM("septem", "acc", "septem", "rēgēs")), n("rēgēs", "acc", "rēx"), P(v("habuit", "habeō", "had"), ".")],
          translation: "Rome had <b>seven</b> kings.",
          options: forms(["septem","septimus","sex","septendecim"]), answer: "septem",
          whyNot: {
            "septimus": "<i>Septimus</i> is “seventh”: it gives a place, and it would be one king.",
            "sex": "<i>Sex</i> is six, VI, one fewer. Seven is <i>septem</i>: think of September.",
            "septendecim": "<i>Septendecim</i> is seventeen, XVII: <i>septen-</i> and <i>-decim</i>, seven and ten. The English says seven."
          },
          clues: [
            { say: "Seven, not seventeen.", eliminates: "septendecim" },
            { say: "The English counts: seven, not seventh.", eliminates: "septimus" }
          ],
          why: "The English counts the kings: seven, VII, <b>septem</b>. From <i>quattuor</i> to <i>centum</i> a counting word has one form, so <i>septem</i> fits any case." },
        { id: "c15-fin-2", type: "choice", shuffle: true,
          prompt: "Which words are the number XXII?",
          options: forms(["vīgintī duo","duodecim","duodēvīgintī","vīgintī trēs"]), answer: "vīgintī duo",
          whyNot: {
            "duodecim": "<i>Duodecim</i> is twelve, XII: <i>duo</i> and <i>-decim</i>, two and ten. XXII has two X’s.",
            "duodēvīgintī": "<i>Duodēvīgintī</i> is eighteen, XVIII: two from twenty. XXII adds two to twenty.",
            "vīgintī trēs": "<i>Vīgintī trēs</i> is twenty-three, XXIII. XXII has two I’s after the X’s: <i>duo</i>."
          },
          clues: [
            { say: "XXII has two X’s: more than twenty.", eliminates: "duodecim" },
            { say: "Two I’s after the X’s, not three.", eliminates: "vīgintī trēs" }
          ],
          why: "Read the numeral from the left: XX is twenty, <i>vīgintī</i>; II is two, <i>duo</i>. The twenty comes first: <b>vīgintī duo</b>." },
        { id: "c15-fin-3", type: "choice", shuffle: true,
          prompt: "<i>Quīndecim et decem sunt…</i> Which number is the sum?",
          options: forms(["vīgintī quīnque","quīndecim","vīgintī quattuor","centum"]), answer: "vīgintī quīnque",
          whyNot: {
            "quīndecim": "<i>Quīndecim</i> is fifteen, XV. Ten was added to it.",
            "vīgintī quattuor": "<i>Vīgintī quattuor</i> is twenty-four, XXIV: one too few.",
            "centum": "<i>Centum</i> is a hundred, C, as in English “century”. Fifteen and ten are far fewer."
          },
          clues: [
            { say: "The sum is far less than a hundred.", eliminates: "centum" },
            { say: "Ten was added to fifteen.", eliminates: "quīndecim" }
          ],
          why: "Fifteen and ten are twenty-five, XXV. Say the twenty, then the unit: <b>vīgintī quīnque</b>." },
        { id: "c15-fin-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The citizens create <u>two</u> consuls.”" + GAP_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), T(NUM("duōs", "acc", "duo", "cōnsulēs")), n("cōnsulēs", "acc", "cōnsul"), P(v("creant", "creō", "create"), ".")],
          translation: "The citizens create <b>two</b> consuls.",
          options: forms(["duōs","duās","duōbus","duōrum"]), answer: "duōs",
          whyNot: {
            "duās": "<i>Duās</i> is the feminine object form. A consul is masculine.",
            "duōbus": "<i>Duōbus</i> is the dative or ablative, “to two” or “with two”. The consuls are the object.",
            "duōrum": "<i>Duōrum</i> is the genitive, “of two”. The English has no “of”."
          },
          clues: [
            { say: "No “of” in the English.", eliminates: "duōrum" },
            { say: "A consul is masculine.", eliminates: "duās" }
          ],
          why: "Ask the job and the gender: <i>cōnsulēs</i> is the object, and a consul is masculine. So here the form is <b>duōs</b>, with <b>-ōs</b> like <i>bonōs</i>." },
        { id: "c15-fin-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen gives gifts <u>to three</u> girls.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), T(NUM("tribus", "dat", "trēs", "puellīs")), n("puellīs", "dat", "puella"), n("dōna", "acc", "dōnum"), P(v("dat", "dō", "gives"), ".")],
          translation: "The queen gives gifts <b>to three</b> girls.",
          options: forms(["tribus","trium","trēs","tria"]), answer: "tribus",
          whyNot: {
            "trium": "<i>Trium</i> is the genitive, “of three”. The English says “to”.",
            "trēs": "<i>Trēs</i> is the subject or object form, but <i>rēgīna</i> is the subject and <i>dōna</i> the object.",
            "tria": "<i>Tria</i> is the neuter subject or object form. A girl is feminine."
          },
          clues: [
            { say: "“To”, not “of”.", eliminates: "trium" },
            { say: "A girl is feminine.", eliminates: "tria" }
          ],
          why: "Ask who gets the gifts: three girls, the dative. <i>Trēs</i> has one form for the dative and the ablative, in every gender: <b>tribus</b>." },
        { id: "c15-fin-6", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>A thousand</u> citizens wait for Caesar.”" + GAP_PROMPT,
          words: [T(NUM("Mīlle", "nom", "mīlle", "cīvēs")), n("cīvēs", "nom", "cīvis"), n("Caesarem", "acc", "Caesar"), P(v("exspectant", "exspectō", "wait for"), ".")],
          translation: "<b>A thousand</b> citizens wait for Caesar.",
          options: forms(["Mīlle","Mīlia","Centum","Mīlibus"]), answer: "Mīlle",
          whyNot: {
            "Mīlia": "<i>Mīlia</i> is “thousands”, a noun: it would need the genitive, <i>cīvium</i>.",
            "Centum": "<i>Centum</i> is a hundred, C, as in “century”. A thousand is M: <i>mīlle</i>.",
            "Mīlibus": "<i>Mīlibus</i> is the dative or ablative of <i>mīlia</i>. The citizens are the subject."
          },
          clues: [
            { say: "A thousand, not a hundred.", eliminates: "Centum" },
            { say: "The citizens are the subject.", eliminates: "Mīlibus" }
          ],
          why: "One thousand is <b>mīlle</b>: a describing word with one form, beside its noun: <i>mīlle cīvēs</i>. More thousands are <i>mīlia</i>, a noun." },
        { id: "c15-fin-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen praises the <u>third</u> song.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), T(A(n("tertium", "acc", "tertius"), "carmen")), n("carmen", "acc", "carmen"), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The queen praises the <b>third</b> song.",
          options: forms(["tertium","trēs","tertiam","tertius"]), answer: "tertium",
          whyNot: {
            "trēs": "<i>Trēs</i> is three: it counts. The English gives a place, and <i>carmen</i> is one.",
            "tertiam": "<i>Tertiam</i> is feminine, with <b>-am</b>. <i>Carmen</i> is neuter.",
            "tertius": "<i>Tertius</i> is the masculine subject form. <i>Carmen</i> is neuter, and the queen praises it: the object."
          },
          clues: [
            { say: "Third, not three.", eliminates: "trēs" },
            { say: "<i>Carmen</i> is neuter.", eliminates: "tertiam" }
          ],
          why: "Find the noun: <i>carmen</i>, neuter, the object. <i>Tertius</i> goes like <i>magnus</i> and copies it: <b>tertium</b>, as in <i>magnum carmen</i>." },
        { id: "c15-fin-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors <u>fear</u> the storm.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), n("tempestātem", "acc", "tempestās"), T(P(v("timent", "timeō", "fear"), "."))],
          translation: "The sailors <b>fear</b> the storm.",
          options: forms(["timent","terrent","timet","tenent"]), answer: "timent",
          whyNot: {
            "terrent": "<i>Terrent</i> is “they frighten”: there the fear goes the other way.",
            "timet": "<i>Timet</i> ends in a lone <b>-t</b>: one person. <i>Nautae</i> is more than one.",
            "tenent": "<i>Tenent</i> is “they hold”, from <i>teneō</i>. The sailors do not hold the storm: they fear it."
          },
          clues: [
            { say: "<i>Tenent</i> is “they hold”.", eliminates: "tenent" },
            { say: "<i>Nautae</i> is plural.", eliminates: "timet" }
          ],
          why: "Find the doers: <i>nautae</i>, more than one, so <b>-nt</b>. <i>Timeō</i> is “fear”, and the one who fears is the subject: <b>timent</b>." },
        { id: "c15-fin-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The unfortunate sailor <u>throws</u> the gifts.”" + GAP_PROMPT,
          words: [A(n("Miser", "nom", "miser"), "nauta"), n("nauta", "nom", "nauta"), n("dōna", "acc", "dōnum"), T(P(v("iacit", "iaciō", "throws"), "."))],
          translation: "The unfortunate sailor <b>throws</b> the gifts.",
          options: forms(["iacit","facit","iēcit","iaciunt"]), answer: "iacit",
          whyNot: {
            "facit": "<i>Facit</i> is “he / she / it makes”, from <i>faciō</i>. It looks alike, but the English says “throws”.",
            "iēcit": "<i>Iēcit</i> is “he / she / it threw” or “has thrown”: the perfect. The English says “throws”, now.",
            "iaciunt": "<i>Iaciunt</i> ends in <b>-unt</b>: “they throw”. <i>Nauta</i> is one sailor."
          },
          clues: [
            { say: "<i>Nauta</i> is one sailor.", eliminates: "iaciunt" },
            { say: "He throws now.", eliminates: "iēcit" }
          ],
          why: "Find the doer: <i>nauta</i>, one sailor, throwing now. In the present “he / she / it” ends in <b>-t</b>: <b>iacit</b>, from <i>iaciō</i>." },
        { id: "c15-fin-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The king <u>entrusts</u> the city to the consul.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("urbem", "acc", "urbs"), n("cōnsulī", "dat", "cōnsul"), T(P(v("committit", "committō", "entrusts"), "."))],
          translation: "The king <b>entrusts</b> the city to the consul.",
          options: forms(["committit","mittit","āmittit","commīsit"]), answer: "committit",
          whyNot: {
            "mittit": "<i>Mittit</i> is “he / she / it sends”, with no <i>com-</i> in front.",
            "āmittit": "<i>Āmittit</i> is “he / she / it loses”, with <b>ā-</b> in front. The English says “entrusts”.",
            "commīsit": "<i>Commīsit</i> is “he / she / it entrusted” or “has entrusted”: the perfect. The English says “entrusts”, now."
          },
          clues: [
            { say: "He entrusts it now.", eliminates: "commīsit" },
            { say: "<i>Āmittit</i> is “loses”.", eliminates: "āmittit" }
          ],
          why: "<i>Committō</i>, “entrust”, takes the thing in the accusative, <i>urbem</i>, and the person in the dative, <i>cōnsulī</i>. One king, now: <b>committit</b>." },
        { id: "c15-fin-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The citizens <u>drove out</u> the tyrant.”" + GAP_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), n("tyrannum", "acc", "tyrannus"), T(P(v("ēiēcērunt", "ēiciō", "drove out"), "."))],
          translation: "The citizens <b>drove out</b> the tyrant.",
          options: forms(["ēiēcērunt","ēiciunt","iēcērunt","ēiēcit"]), answer: "ēiēcērunt",
          whyNot: {
            "ēiciunt": "<i>Ēiciunt</i> is “they drive out”, the present. The English says “drove out”: the perfect.",
            "iēcērunt": "<i>Iēcērunt</i> is “they threw”, from <i>iaciō</i>: no <i>ē-</i> in front.",
            "ēiēcit": "<i>Ēiēcit</i> ends in <b>-it</b>: one person drove out. <i>Cīvēs</i> is more than one."
          },
          clues: [
            { say: "It happened before: the perfect.", eliminates: "ēiciunt" },
            { say: "<i>Cīvēs</i> is plural.", eliminates: "ēiēcit" }
          ],
          why: "“Drove out” is the perfect: take the third part, <i>ēiēcī</i>, and its stem <i>ēiēc-</i>. “They” in the perfect is <b>-ērunt</b>: <b>ēiēcērunt</b>." },
        { id: "c15-fin-12", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [A(pr("Eō", "abl", "is", "that"), "annō"), T(n("annō", "time", "annus")), n("rēgīna", "nom", "rēgīna"), IN(), AFTER(n("urbe", "abl", "urbs"), "in"), P(v("vīvēbat", "vīvō", "was living"), ".")],
          translation: "<b>In that year</b> the queen was living in the city.",
          options: opts(["time","means","accomp","nom"]), answer: "time",
          whyNot: {
            means: "<i>Annō</i> is a year, not a tool one uses. Here it says when: “in that year”.",
            accomp: "Accompaniment is a companion, a person, as in <i>cum amīcīs</i>. Here no <i>cum</i>, and a year is no person.",
            nom: "<i>Rēgīna</i> is the subject. <i>Annō</i> is dative or ablative; here the ablative."
          },
          clues: [
            { say: "No <i>cum</i> stands here.", eliminates: "accomp" },
            { say: "<i>Rēgīna</i> is the subject.", eliminates: "nom" }
          ],
          why: "Look for a preposition before <i>eō annō</i>: none. Here a time word in the ablative alone says when: the <b>ablative of time</b>, “in that year”." },
        { id: "c15-fin-13", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Pars", "nom", "pars"), T(n("nautārum", "whole", "nauta")), IN(), AFTER(n("Italiā", "abl", "Italia"), "in"), P(v("manet", "(re)maneō", "remains"), ".")],
          translation: "Part <b>of the sailors</b> remains in Italy.",
          options: opts(["whole","time","means","nom"]), answer: "whole",
          whyNot: {
            time: "<i>Nautārum</i> is no time word, and it ends in <b>-ārum</b>, the genitive. A time when stands in the ablative here.",
            means: "A tool is a thing, in the ablative. <i>Nautārum</i> ends in <b>-ārum</b>, the genitive, and sailors are no tool.",
            nom: "<i>Pars</i> is the subject. <i>Nautārum</i> is genitive."
          },
          clues: [
            { say: "<i>Pars</i> is the subject.", eliminates: "nom" },
            { say: "Sailors say no time.", eliminates: "time" }
          ],
          why: "Look at the word before: <i>pars</i> names a part. The genitive after it is the whole the part is taken from: the <b>genitive of the whole</b>." },
        { id: "c15-fin-14", type: "choice", shuffle: true, gap: true,
          prompt: "“Two <u>of</u> them have a good memory.”" + GAP_PROMPT,
          words: [n("Duae", "nom", "duo"), T(EX()), AFTER(pr("eīs", "abl", "is", "them"), "ex"), A(n("bonam", "acc", "bonus"), "memoriam"), n("memoriam", "acc", "memoria"), P(v("habent", "habeō", "have"), ".")],
          translation: "Two <b>of</b> them have a good memory.",
          options: forms(["ex","cum","sine","inter"]), answer: "ex",
          whyNot: {
            "cum": "<i>Cum</i> is “with”: “two have a good memory with them”. The English says “two of them”.",
            "sine": "<i>Sine</i> is “without”: two without them. The English says “two of them”.",
            "inter": "<i>Inter</i> is “among”, and it takes the accusative. <i>Eīs</i> is the ablative here."
          },
          clues: [
            { say: "Not “without”.", eliminates: "sine" },
            { say: "<i>Inter</i> takes the accusative.", eliminates: "inter" }
          ],
          why: "After a counting word like <i>duae</i>, “of” is <b>ex</b> or <i>dē</i> with the ablative: <i>duae ex eīs</i>." },
        { id: "c15-fin-15", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Within a few hours</u> the storm will come.”" + GAP_PROMPT,
          words: [T(n("Paucīs hōrīs", "time", "hōra")), n("tempestās", "nom", "tempestās"), P(v("veniet", "veniō", "will come"), ".")],
          translation: "<b>Within a few hours</b> the storm will come.",
          options: forms(["Paucīs hōrīs","Paucās hōrās","Paucārum hōrārum","Paucīs annīs"]), answer: "Paucīs hōrīs",
          whyNot: {
            "Paucās hōrās": "<i>Paucās hōrās</i> is the accusative: with a time word it says how long, “for a few hours”, not “within”.",
            "Paucārum hōrārum": "<i>Paucārum hōrārum</i> is the genitive, “of a few hours”. The English has no “of”.",
            "Paucīs annīs": "<i>Paucīs annīs</i> is the same case, but <i>annus</i> is “year”: “within a few years”. The English says hours."
          },
          clues: [
            { say: "No “of” in the English.", eliminates: "Paucārum hōrārum" },
            { say: "Hours, not years.", eliminates: "Paucīs annīs" }
          ],
          why: "Ask “within what time?”: a few hours. Here a time word in the ablative, with no preposition, says it: <b>paucīs hōrīs</b>." }
      ]
    },
  ];

  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["15"] = {
    chapter: 15,
    grade: 7,
    title: "Count in Latin; part of a whole; when",
    bookTitle: "Numerals; Genitive of the Whole; Ablative with Numerals and Ablative of Time",
    jobs: JOBS,
    method: [
      { title: "Find the number", text: "ūnus, duo, trēs and mīlia change; quattuor to centum and mīlle have one form; prīmus to mīllēsimus go like magnus." },
      { title: "Part of what?", text: "After a counting word like trēs, ex or dē and the ablative; after pars, nēmō, nihil, satis or mīlia, the genitive." },
      { title: "A time word?", text: "In the ablative, alone, it says when or within what time." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 15, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 15: nouns", items: [
          { la: "Italia, Italiae", note: "f.", en: "Italy" },
          { la: "memoria, memoriae", note: "f.", en: "memory, recollection" },
          { la: "tempestās, tempestātis", note: "f.", en: "period of time, season; weather, storm" },
          { la: "mīlia, mīlium", note: "n.", en: "thousands" }
        ] },
        { title: "Chapter 15: numbers", items: [
          { la: "ūnus, ūna, ūnum", en: "one (I)" },
          { la: "duo, duae, duo", en: "two (II)" },
          { la: "trēs, tria", en: "three (III)" },
          { la: "quattuor", en: "four (IV)" },
          { la: "quīnque", en: "five (V)" },
          { la: "sex", en: "six (VI)" },
          { la: "septem", en: "seven (VII)" },
          { la: "octō", en: "eight (VIII)" },
          { la: "novem", en: "nine (IX)" },
          { la: "decem", en: "ten (X)" },
          { la: "vīgintī", en: "twenty (XX)" },
          { la: "centum", note: "indecl. adj.", en: "a hundred (C)" },
          { la: "mīlle", note: "indecl. adj.", en: "a thousand (M)" },
          { la: "prīmus, prīma, prīmum", en: "first" },
          { la: "secundus, secunda, secundum; (or) alter, altera, alterum", en: "second" },
          { la: "tertius", en: "third" },
          { la: "quārtus", en: "fourth" },
          { la: "quīntus", en: "fifth" },
          { la: "sextus", en: "sixth" },
          { la: "septimus", en: "seventh" },
          { la: "octāvus", en: "eighth" },
          { la: "nōnus", en: "ninth" },
          { la: "decimus", en: "tenth" },
          { la: "vīcēsimus", en: "twentieth" },
          { la: "centēsimus", en: "one hundredth" },
          { la: "mīllēsimus", en: "one thousandth" },
          { la: "ūndecim", en: "eleven (XI)" },
          { la: "duodecim", en: "twelve (XII)" },
          { la: "tredecim", en: "thirteen (XIII)" },
          { la: "quattuordecim", en: "fourteen (XIV)" },
          { la: "quīndecim", en: "fifteen (XV)" },
          { la: "sēdecim", en: "sixteen (XVI)" },
          { la: "septendecim", en: "seventeen (XVII)" },
          { la: "duodēvīgintī", en: "eighteen (XVIII)" },
          { la: "ūndēvīgintī", en: "nineteen (XIX)" },
          { la: "vīgintī ūnus", en: "twenty-one (XXI)" },
          { la: "vīgintī duo", en: "twenty-two (XXII)" },
          { la: "vīgintī trēs", en: "twenty-three (XXIII)" },
          { la: "vīgintī quattuor", en: "twenty-four (XXIV)" },
          { la: "vīgintī quīnque", en: "twenty-five (XXV)" },
          { la: "ūndecimus, ūndecima, ūndecimum", en: "eleventh" },
          { la: "duodecimus, duodecima, duodecimum", en: "twelfth" }
        ] },
        { title: "Chapter 15: other words", items: [
          { la: "miser, misera, miserum", en: "wretched, miserable, unfortunate" },
          { la: "inter (+acc.)", en: "between, among" },
          { la: "itaque", en: "and so, therefore" }
        ] },
        { title: "Chapter 15: verbs (principal parts)", items: [
          { la: "committō, committere, commīsī, commissum", en: "to entrust, to commit" },
          { la: "exspectō, exspectāre, exspectāvī, exspectātum", en: "to look for, to expect, to await" },
          { la: "iaciō, iacere, iēcī, iactum", en: "to throw, to hurl" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "ēiciō, ēicere, ēiēcī, ēiectum", en: "to throw out, to drive out" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "aqua, aquae", note: "f.", en: "water" },
          { la: "Asia, Asiae", note: "f.", en: "Asia (Minor)" },
          { la: "cūra, cūrae", note: "f.", en: "care, attention, caution, anxiety" },
          { la: "fāma, fāmae", note: "f.", en: "rumor, report; fame, reputation" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "hōra, hōrae", note: "f.", en: "hour, time" },
          { la: "mora, morae", note: "f.", en: "delay" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "nihil", note: "n.", en: "nothing" },
          { la: "pecūnia, pecūniae", note: "f.", en: "money" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "Rōma, Rōmae", note: "f.", en: "Rome" },
          { la: "rosa, rosae", note: "f.", en: "rose" },
          { la: "sententia, sententiae", note: "f.", en: "feeling, thought, opinion, vote, sentence" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "annus, annī", note: "m.", en: "year" },
          { la: "bellum, bellī", note: "n.", en: "war" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "prīncipium, prīncipiī", note: "n.", en: "beginning" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "tyrannus, tyrannī", note: "m.", en: "absolute ruler, tyrant" },
          { la: "verbum, verbī", note: "n.", en: "word" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "Caesar, Caesaris", note: "m.", en: "Caesar" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "Cicerō, Cicerōnis", note: "m.", en: "Cicero, the Roman writer" },
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "cōnsul, cōnsulis", note: "m.", en: "consul" },
          { la: "labor, labōris", note: "m.", en: "labor, work, toil; a work, production" },
          { la: "lībertās, lībertātis", note: "f.", en: "liberty" },
          { la: "mare, maris", note: "n.", en: "sea" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "nūbēs, nūbis", note: "f.", en: "cloud" },
          { la: "pars, partis", note: "f.", en: "part, share; direction" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "timor, timōris", note: "m.", en: "fear" },
          { la: "urbs, urbis", note: "f.", en: "city" },
          { la: "virtūs, virtūtis", note: "f.", en: "manliness, courage; excellence, character, worth, virtue" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "avārus, avāra, avārum", en: "greedy, avaricious" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "līber, lībera, līberum", en: "free" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "malus, mala, malum", en: "bad, wicked, evil" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "novus, nova, novum", en: "new; strange" },
          { la: "nūllus, nūlla, nūllum", en: "not any, no, none (<i>nūllīus</i>, <i>nūllī</i>)" },
          { la: "parvus, parva, parvum", en: "small, little" },
          { la: "paucī, paucae, pauca", en: "(usually pl.) few, a few" },
          { la: "pulcher, pulchra, pulchrum", en: "beautiful, handsome; fine" },
          { la: "sōlus, sōla, sōlum", en: "alone, only; the only (<i>sōlīus</i>, <i>sōlī</i>)" },
          { la: "tōtus, tōta, tōtum", en: "whole, entire (<i>tōtīus</i>, <i>tōtī</i>)" }
        ] },
        { title: "Older pronouns", items: [
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" },
          { la: "quid", en: "what" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "āmittō, āmittere, āmīsī, āmissum", en: "to send away; to lose, to let go" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "cēnō, cēnāre, cēnāvī, cēnātum", en: "to dine" },
          { la: "cōgitō, cōgitāre, cōgitāvī, cōgitātum", en: "to think, to ponder, to consider, to plan" },
          { la: "cōnservō, cōnservāre, cōnservāvī, cōnservātum", en: "preserve, conserve, maintain" },
          { la: "creō, creāre, creāvī, creātum", en: "to create" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "errō, errāre, errāvī, errātum", en: "to wander; to err, to go astray, to make a mistake" },
          { la: "faciō, facere, fēcī, factum", en: "to make, to do, to accomplish" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "gerō, gerere, gessī, gestum", en: "to carry; to carry on, to manage, to conduct, to wage, to accomplish, to perform" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "iungō, iungere, iūnxī, iūnctum", en: "to join (third conjugation)" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "stō, stāre, stetī, statum", en: "to stand, to stand still; to stand firm (first conjugation, but the third part is <i>stetī</i>)" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "teneō, tenēre, tenuī, tentum", en: "to hold, to keep, to possess, to restrain" },
          { la: "terreō, terrēre, terruī, territum", en: "to frighten, to terrify" },
          { la: "tolerō, tolerāre, tolerāvī, tolerātum", en: "to bear, to endure" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vincō, vincere, vīcī, victum", en: "to conquer, to overcome" },
          { la: "vītō, vītāre, vītāvī, vītātum", en: "to avoid, to shun" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "cum", note: "preposition (takes the ablative)", en: "with (on the end of <i>mē</i>, <i>tē</i>, <i>sē</i>, <i>nōbīs</i>, <i>vōbīs</i>: <i>sēcum</i>)" },
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "ex (or) ē", note: "preposition (takes the ablative)", en: "out of, from, from within; by reason of, on account of" },
          { la: "hodiē", en: "today" },
          { la: "in", note: "preposition (takes the ablative here)", en: "in, on" },
          { la: "satis", note: "n.", en: "enough, sufficient, sufficiently" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
