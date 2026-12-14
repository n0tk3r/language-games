/*!
 * Case Detective: the case files of Wheelock's chapter 7 (6th grade, Latin IA), unit "7".
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["7"] and has no other effect. The game loads it when a
 * player's casebook opens chapter 7 (js/courses.js lists it, with its add-ons js/units/ch07b.js, ch07t.js and
 * ch07l.js).
 *
 * Strings named say / right / wrong / why / prompt / translation / hook / note (of a chart) / en (of the
 * word list) / title (of the unit and of a word-list group), and the texts in whyNot, may contain the inline
 * tags <b>, <i> and <u> only. Everything else is plain text: file titles and blurbs, the method, recap items,
 * option labels and subs, choices, a word's g and tag, a chart's title, a word-list note.
 *
 * Shape: the unit shape of js/units/ch03.js and ch06.js. Everything not listed there is as in CD_DATA (see the
 * header of js/data.js):
 *
 * CD_UNITS["7"] = {
 *   chapter: 7, grade: 6, title, bookTitle,      // bookTitle: Wheelock's own chapter title
 *   jobs:     { pred }   the predicate nominative, exactly as js/units/ch04.js defines it (c7-agr-9 asks it)
 *   method:   [{ title, text }] x3,
 *   charts:   [{ id: "d3", title, note, models: [rēx, virtūs, homō, corpus], adjective: magnus }],
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c7-base     1  the base from the genitive (rēgis, rēg-); the entry to learn whole: nominative, genitive,
 *                    gender; which entry is written right; which noun is not of the third declension
 *     c7-endings  2  the endings of the third declension on the base: -is against -ī, -em, -e, -ēs, -um,
 *                    -ibus, the neuter -a; post with the accusative; with a training case on rēgī
 *     c7-agree    3  a describing word of the first two declensions with a third-declension noun (magnus rēx,
 *                    magna virtūs, magnum corpus): it agrees in gender, number and case, not in its look
 *     c7-final    4  the jobs of the cases with third-declension nouns; post and sub; audeō with an infinitive
 *   ]
 * }
 * The add-on "7b" (c7-three, c7-pairs, c7-test, files 5 to 7) comes after these, then "Say It in English" (c7-say,
 * file 8, add-on "7t") and "Say It in Latin" (c7-lat, file 9, add-on "7l"); then the "Every noun" (c7-nouns, 10)
 * and "Every verb" (c7-verbs, 11) files, which the game makes.
 *
 * Words: chapters 1 to 7 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter, and every word-list entry is its full dictionary entry. Every Latin card and every Latin word of a
 * text is a real form of a word of chapters 1 to 7, macrons as the book prints them; only a card that shows
 * a base (rēg-, with its hyphen) may be a piece and not a word. Verbs: the present, imperfect and future, the
 * imperative and the infinitive of the first and second conjugations, sum, possum and audeō (with an
 * infinitive, as possum); a perfect only inside a dictionary entry (ausus sum). necō stands in the word list
 * only.
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A job card, and a card
 * that names a case (and a number), has the key of the case, or of the job "pred". A card that names a
 * person, number and tense has the key of that cell ("fut.3s": the cell keys of js/verbdrill.js).
 * A verb that is itself the question (VT below) shows its dictionary meaning only on a tap (“dare”), so the
 * tap never tells the tense or the person; its tag, shown after the answer, names the tense.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js. Tags: "describes X" (a describing word and its
 * noun), "says what X are" (a predicate nominative and its subject), "adjective" (a predicate adjective that
 * is the question), "infinitive", "after post", "after sub", "after sine", and the tense of a verb that is
 * the question.
 * (2.13.4) The alibis (whyNot) and case notes (why) teach the step and the rule, not the answer alone.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* the meaning of each noun and describing word: shown when a word is tapped, so it never tells the case */
  var LEX = {
    "agricola": "farmer", "amor": "love", "bellum": "war", "caelum": "sky, heaven", "carmen": "song, poem",
    "cīvitās": "state, citizenship", "corpus": "body", "discipulus": "student, pupil", "dōnum": "gift",
    "fīlia": "daughter", "fīlius": "son", "homō": "human being, man", "labor": "labor, work, toil",
    "liber": "book", "litterae": "a letter (that is sent), literature", "magister": "teacher",
    "mōs": "habit, custom, manner", "nauta": "sailor", "nōmen": "name", "patria": "country, fatherland",
    "pāx": "peace", "poēta": "poet", "populus": "people, nation", "puella": "girl", "puer": "boy",
    "rēgīna": "queen", "rēx": "king", "rosa": "rose", "tempus": "time; occasion", "uxor": "wife",
    "virgō": "maiden", "virtūs": "courage, virtue",
    "bonus": "good, kind", "magnus": "great, big", "malus": "bad", "noster": "our", "novus": "new, strange",
    "sānus": "healthy, sound"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun or describing word */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** an infinitive, with its meaning (“to call”) and its tag */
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
  /** a predicate nominative: its label names the subject and the verb (“says what tempora are”) */
  function PR(word, subject, be) { word.tag = "says what " + subject + " " + be; return word; }
  function O() { return { w: "Ō", r: null, lemma: "Ō", g: "O! (calling out to someone)" }; }
  function SINE(capital) { return x(capital ? "Sine" : "sine", "sine", "without"); }
  function POST() { return x("post", "post", "after, behind"); }
  function SUB() { return x("sub", "sub", "under, up under, close to"); }
  function CRAS(capital) { return x(capital ? "Crās" : "crās", "crās", "tomorrow"); }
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
  /* the case alone, where no job card fits: after post, and after sub, which takes two cases */
  function cases(keys) { return keys.map(function (k) { return { k: k, label: CASE_NAME[k] }; }); }
  /* a case and a number, with the English of the form asked; list: [[case, "singular" | "plural", English], ...] */
  function caseNum(list) { return list.map(function (p) { return { k: p[0], label: CASE_NAME[p[0]] + " " + p[1], sub: p[2] }; }); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* a cell: "fut.3s" -> "3rd singular, future" (the person, the number and the tense, short enough for a card) */
  var PERSON = { "1": "1st", "2": "2nd", "3": "3rd" }, NUMBER = { s: "singular", p: "plural" };
  var TENSE_LOW = { pres: "present", impf: "imperfect", fut: "future" };
  function cellName(key) { var t = key.split("."); return PERSON[t[1].charAt(0)] + " " + NUMBER[t[1].charAt(1)] + ", " + TENSE_LOW[t[0]]; }
  /** cards that name the person, number and tense of a form; list: [[cell, its English], ...] */
  function cells(list) { return list.map(function (p) { return { k: p[0], label: cellName(p[0]), sub: p[1] }; }); }
  /* the three suspects of an -ī word in the third declension: the readings an -ī brings from amīcus */
  function iSuspects() {
    return [
      { k: "dat", label: "Dative singular", sub: "Who receives it?" },
      { k: "gen", label: "Genitive singular", sub: "Whose is it?" },
      { k: "nom", label: "Nominative plural", sub: "Who does it? (more than one)" }
    ];
  }
  var FORM_PROMPT = "What is the highlighted verb?";
  var JOB_PROMPT = "What job does the highlighted word do?";
  var CASE_PROMPT = "What case is the highlighted word?";
  var GAP_PROMPT = " Which form fills the gap?";

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c7-base", n: 1, title: "Find the Base",
      blurb: "rēx, rēgis: the base hides in the genitive.",
      briefing: [
        { mood: "wave", show: "chart", chart: "d3",
          say: "New chapter, new declension: the <b>third</b>. Its model noun is <i>rēx</i>, <i>rēgis</i>, m., “king”. Its nouns end in all sorts of ways: <i>rēx</i>, <i>virtūs</i>, <i>homō</i>, <i>corpus</i>." },
        { mood: "point",
          say: "The nominative hides the base. Look at the entry’s second word, the <b>genitive</b>: <i>rēgis</i>. Take off <b>-is</b> and you have the base, <i>rēg-</i>. Then add the endings: <i>rēgem</i>, <i>rēgī</i>." },
        { mood: "think", show: "recap",
          say: "Every noun comes with three things to learn: the nominative, the genitive and the <b>gender</b>. Here the ending will not tell you the gender: <i>virtūs</i> is feminine, <i>corpus</i> is neuter." },
        { mood: "point", point: "notebook",
          say: "The chart of <i>rēx</i> is in your <b>Notebook</b> now, with <i>virtūs</i>, <i>homō</i> and <i>corpus</i>." },
        { mood: "search", say: "Let’s find some bases. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: {
        kind: "endings",
        items: [
          { ending: "-is", k: "gen", number: "singular", example: "rēgis", meaning: "of the king", hook: "Take off -is: rēg-" },
          { ending: "-is", k: "gen", number: "singular", example: "corporis", meaning: "of the body", hook: "Take off -is: corpor-" },
          { ending: "-is", k: "gen", number: "singular", example: "hominis", meaning: "of the human being", hook: "Take off -is: homin-" }
        ]
      },
      questions: [
        { id: "c7-base-1", type: "choice", shuffle: true,
          prompt: "The entry is <i>rēx, rēgis</i>, m. What is the base?",
          options: forms(["rēg-", "rēx-", "rēgis-", "rē-"]), answer: "rēg-",
          whyNot: {
            "rēx-": "<i>Rēx</i> is the nominative, and the nominative hides the base. Look at the genitive, <i>rēgis</i>.",
            "rēgis-": "<i>Rēgis</i> is the whole genitive. Take <b>-is</b> off it first.",
            "rē-": "<i>Rē-</i> drops the <b>g</b> too. Only <b>-is</b> comes off <i>rēgis</i>, and everything before it stays."
          },
          clues: [
            { say: "The base comes from the entry’s <b>second</b> word, the genitive.", eliminates: "rēx-" },
            { say: "Take <b>-is</b> off the genitive, and keep everything before it.", eliminates: "rēgis-" }
          ],
          why: "Find the genitive, the entry’s second word: <i>rēgis</i>. Take off <b>-is</b>: the base is <b>rēg-</b>. The endings go on it: <i>rēgem</i>, <i>rēgī</i>." },
        { id: "c7-base-2", type: "choice", shuffle: true,
          prompt: "The entry is <i>corpus, corporis</i>, n. What is the base?",
          options: forms(["corpor-", "corp-", "corpus-", "corporis-"]), answer: "corpor-",
          whyNot: {
            "corp-": "<i>Corpus</i> is not like <i>amīcus</i>. Its genitive is <i>corporis</i>, so the base keeps its <b>-or-</b>.",
            "corpus-": "<i>Corpus</i> is the nominative, and it hides the base. Look at the genitive.",
            "corporis-": "<i>Corporis</i> is the whole genitive. Take <b>-is</b> off it first."
          },
          clues: [
            { say: "<i>Corpus</i> is not <i>amīcus</i>. Look at its genitive, not at its <b>-us</b>.", eliminates: "corp-" },
            { say: "The nominative does not always show the base. The genitive does.", eliminates: "corpus-" }
          ],
          why: "Take <b>-is</b> off the genitive <i>corporis</i>: the base is <b>corpor-</b>. The nominative <i>corpus</i> does not show it. Then add endings: <i>corpora</i>, <i>corporibus</i>." },
        { id: "c7-base-3", type: "choice", shuffle: true,
          prompt: "Which word completes the entry? <i>homō</i>, ___, m., “human being”",
          options: forms(["hominis", "hominī", "hominum", "hominēs"]), answer: "hominis",
          whyNot: {
            "hominī": "<i>Hominī</i> ends in <b>-ī</b>: in the third declension that is “to the human being”. An entry gives the genitive, “of”.",
            "hominum": "<i>Hominum</i> is the genitive <b>plural</b>, “of the human beings”. An entry gives the singular.",
            "hominēs": "<i>Hominēs</i> is plural: “human beings”. An entry gives the genitive singular."
          },
          clues: [
            { say: "An entry’s second word is the genitive singular, “of”. <b>-ī</b> means “to”.", eliminates: "hominī" },
            { say: "An entry gives the genitive of <b>one</b>. <b>-um</b> is “of” more than one.", eliminates: "hominum" }
          ],
          why: "An entry’s second word is the genitive singular, and in the third declension it ends in <b>-is</b>: <b>hominis</b>. The <b>ō</b> of <i>homō</i> turns into <b>in</b>: the base is <i>homin-</i>." },
        { id: "c7-base-4", type: "choice", shuffle: true,
          prompt: "Which is the full entry of <i>virtūs</i>, “courage”?",
          options: forms(["virtūs, virtūtis, f.", "virtūs, virtūtis, m.", "virtūs, virtūtis, n.", "virtūs, virtūtī, f."]), answer: "virtūs, virtūtis, f.",
          whyNot: {
            "virtūs, virtūtis, m.": "<i>Virtūs</i> looks like <i>amīcus</i>, but it is feminine. In the third declension the entry tells the gender, not the ending.",
            "virtūs, virtūtis, n.": "<i>Virtūs</i> looks like <i>corpus</i>, but it is not neuter. It is feminine, like <i>sapientia</i>.",
            "virtūs, virtūtī, f.": "<i>Virtūtī</i> means “to courage”. The second part of an entry is the genitive, with <b>-is</b>."
          },
          clues: [
            { say: "The second part of an entry is the genitive. Here it ends in <b>-is</b>.", eliminates: "virtūs, virtūtī, f." },
            { say: "<i>Virtūs</i> is a quality, like <i>sapientia</i>, “wisdom”. Such words are often feminine.", eliminates: "virtūs, virtūtis, n." }
          ],
          why: "Read the genitive: <i>virtūtis</i>, with <b>-is</b>. Then the gender, learned with the entry: <i>virtūs</i> is feminine, whatever its ending. <b>virtūs, virtūtis, f.</b>" },
        { id: "c7-base-5", type: "choice", shuffle: true,
          prompt: "Which is the full entry of <i>tempus</i>, “time”?",
          options: forms(["tempus, temporis, n.", "tempus, tempora, n.", "tempus, temporis, m.", "tempus, temporis, f."]), answer: "tempus, temporis, n.",
          whyNot: {
            "tempus, tempora, n.": "<i>Tempora</i> is the plural, “times”. An entry gives the genitive singular: <i>temporis</i>.",
            "tempus, temporis, m.": "<i>Tempus</i> ends like <i>amīcus</i>, but it is neuter, like <i>corpus</i>.",
            "tempus, temporis, f.": "<i>Tempus</i> is not feminine. It is neuter, like <i>corpus</i> and <i>nōmen</i>."
          },
          clues: [
            { say: "The second part of an entry is the genitive singular, “of time”.", eliminates: "tempus, tempora, n." },
            { say: "<i>Tempus</i> goes like <i>corpus</i>, <i>corporis</i>.", eliminates: "tempus, temporis, f." }
          ],
          why: "Check both parts: the genitive singular <i>temporis</i>, with <b>-is</b>, then the gender. It is neuter: <b>tempus, temporis, n.</b>" },
        { id: "c7-base-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors praise <u>the king</u>.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), T(n("rēgem", "acc", "rēx")), P(v("laudant", "laudō", "(they) praise"), ".")],
          translation: "The sailors praise <b>the king</b>.",
          options: forms(["rēgem", "rēx", "rēgum", "rēgis"]), answer: "rēgem",
          whyNot: {
            "rēx": "<i>Rēx</i> is the nominative, the subject’s form. The king gets the praise: <i>rēg-</i> + <b>em</b>.",
            "rēgum": "<i>Rēgum</i> means “of the kings”: in the third declension <b>-um</b> is the genitive plural, not the object’s <b>-um</b> of <i>amīcum</i>.",
            "rēgis": "<i>Rēgis</i> means “of the king”. Nothing belongs to the king here: he is the one praised."
          },
          clues: [
            { say: "The king gets the praise. Put the object’s ending on the base, <i>rēg-</i>.", eliminates: "rēx" },
            { say: "In this declension <b>-um</b> means “of the …s”.", eliminates: "rēgum" }
          ],
          why: "Ask who gets the praise: the king, the direct object. A third-declension noun that is not neuter takes <b>-em</b> for it, on the base from <i>rēgis</i>: <b>rēgem</b>." },
        { id: "c7-base-7", type: "choice", shuffle: true,
          prompt: "Which entry is written right?",
          options: forms(["cīvitās, cīvitātis, f.", "uxor, uxōris, m.", "carmen, carminis, m.", "virgō, virginī, f."]), answer: "cīvitās, cīvitātis, f.",
          whyNot: {
            "uxor, uxōris, m.": "A wife is feminine: <i>uxor, uxōris</i>, f. It ends like <i>amor</i>, but its gender is its own.",
            "carmen, carminis, m.": "The genitive <i>carminis</i> is right, but the gender is not: <i>carmen</i> is neuter, like <i>nōmen</i>.",
            "virgō, virginī, f.": "<i>Virginī</i> means “to the maiden”. The genitive is <i>virginis</i>: the <b>ō</b> turns into <b>in</b>."
          },
          clues: [
            { say: "The second part of an entry is the genitive, with <b>-is</b>.", eliminates: "virgō, virginī, f." },
            { say: "A wife is a woman. Which gender is that?", eliminates: "uxor, uxōris, m." }
          ],
          why: "Check each entry: a genitive in <b>-is</b>, then the right gender. Only <b>cīvitās, cīvitātis, f.</b> passes both. Learn each noun’s gender with its entry." },
        { id: "c7-base-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet gives a song <u>to the maiden</u>.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(n("virginī", "dat", "virgō")), n("carmen", "acc", "carmen"), P(v("dat", "dō", "gives"), ".")],
          translation: "The poet gives a song <b>to the maiden</b>.",
          options: forms(["virginī", "virgō", "virginis", "virgine"]), answer: "virginī",
          whyNot: {
            "virgō": "<i>Virgō</i> is the nominative. Its <b>-ō</b> is not the <b>-ō</b> of <i>amīcō</i>, “to the friend”.",
            "virginis": "<i>Virginis</i> means “of the maiden”. Nothing belongs to the maiden here: she gets the song.",
            "virgine": "<i>Virgine</i> is the ablative, “by, with, from the maiden”. A giving verb needs a receiver."
          },
          clues: [
            { say: "The <b>-ō</b> of <i>virgō</i> is its nominative, not a “to”.", eliminates: "virgō" },
            { say: "In <i>virginis</i>, <b>-is</b> means “of”.", eliminates: "virginis" }
          ],
          why: "Ask who receives the song: the maiden, so the dative. The third declension’s dative singular is <b>-ī</b>, on the base from <i>virginis</i>: <b>virginī</b>." },
        { id: "c7-base-9", type: "choice", shuffle: true,
          prompt: "All four are words of chapter 7. Which one is <b>not</b> in the third declension?",
          options: forms(["terra, terrae, f.", "pāx, pācis, f.", "nōmen, nōminis, n.", "labor, labōris, m."]), answer: "terra, terrae, f.",
          whyNot: {
            "pāx, pācis, f.": "Its genitive, <i>pācis</i>, ends in <b>-is</b>: third declension.",
            "nōmen, nōminis, n.": "Its genitive, <i>nōminis</i>, ends in <b>-is</b>: third declension.",
            "labor, labōris, m.": "Its genitive, <i>labōris</i>, ends in <b>-is</b>: third declension."
          },
          clues: [
            { say: "Look at each genitive. <i>Pācis</i> ends in <b>-is</b>: third declension.", eliminates: "pāx, pācis, f." },
            { say: "<i>Nōminis</i> ends in <b>-is</b> too.", eliminates: "nōmen, nōminis, n." }
          ],
          why: "Read each entry’s genitive: it tells the declension. <b>-ae</b> is first, <b>-ī</b> second, <b>-is</b> third. Only <b>terra, terrae</b> has <b>-ae</b>: it goes like <i>porta</i>." },
        { id: "c7-base-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet praises <u>love</u> of country.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(n("amōrem", "acc", "amor")), n("patriae", "gen", "patria"), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The poet praises <b>love</b> of country.",
          options: forms(["amōrem", "amor", "amōrum", "amōris"]), answer: "amōrem",
          whyNot: {
            "amor": "<i>Amor</i> is the nominative. The love gets the praise: <i>amōr-</i> + <b>em</b>.",
            "amōrum": "<i>Amōrum</i> means “of the loves”: in the third declension <b>-um</b> is the genitive plural. Here love is what gets praised.",
            "amōris": "<i>Amōris</i> means “of love”. The “of” in this sentence is <i>patriae</i>; love itself gets the praise."
          },
          clues: [
            { say: "Love gets the praise. The direct object needs an ending on the base.", eliminates: "amor" },
            { say: "Here <b>-um</b> means “of the …s”.", eliminates: "amōrum" }
          ],
          why: "Ask what gets the praise: love, the direct object. Take the base from <i>amōris</i>, with its long <b>ō</b>, and add <b>-em</b>, as <i>rēx</i> does: <b>amōrem</b>." }
      ]
    },

    /* ============================ FILE 2 ============================ */
    {
      id: "c7-endings", n: 2, title: "Third-Declension Fingerprints",
      blurb: "rēgī or rēgis? New endings, old jobs.",
      briefing: [
        { mood: "wave",
          say: "Same six jobs, new endings. Put them on the base: <i>rēg-</i> + <b>is</b>, “of the king”; <i>rēg-</i> + <b>ī</b>, “to the king”; <i>rēg-</i> + <b>em</b>, the king as object; <i>rēg-</i> + <b>e</b>, “by, with, from the king”." },
        { mood: "point", show: "recap",
          say: "Careful with <b>-ī</b>! In <i>amīcus</i> it meant “of the friend” or “the friends”. Here <i>rēgī</i> means “<b>to</b> the king”. “Of the king” is <i>rēgis</i>." },
        { mood: "point",
          say: "The plural: <b>-ēs</b> for the subject and the object (<i>rēgēs</i>), <b>-um</b> for “of the kings” (<i>rēgum</i>), <b>-ibus</b> for “to” or “by, with, from” the kings (<i>rēgibus</i>). A neuter like <i>corpus</i> has <b>-a</b>: <i>corpora</i>." },
        { mood: "think",
          say: "And a new little word: <i>post</i>, “after, behind”. It takes the <b>accusative</b>, as <i>propter</i> does: <i>post rēgēs</i>." },
        { mood: "search", say: "Watch my method on a training case." }
      ],
      recap: {
        kind: "endings",
        items: [
          { ending: "-is", k: "gen", number: "singular", example: "rēgis", meaning: "of the king", hook: "-is: whose?" },
          { ending: "-ī", k: "dat", number: "singular", example: "rēgī", meaning: "to the king", hook: "Not the -ī of amīcī!" },
          { ending: "-e", k: "abl", number: "singular", example: "rēge", meaning: "by, with, from the king", hook: "Not the -e of amīce!" }
        ]
      },
      training: {
        id: "c7-endings-training",
        title: "Training case: the -ī that changed sides",
        words: [
          n("Rēgīna", "nom", "rēgīna"),
          T(n("rēgī", "dat", "rēx")),
          n("litterās", "acc", "litterae"),
          P(v("dat", "dō", "gives"), ".")
        ],
        translation: "The queen gives a letter <b>to the king</b>.",
        suspects: iSuspects(),
        steps: [
          { id: "meet", kind: "say", mood: "point",
            say: "Our mystery word is <b>rēgī</b>. In chapter 3 an <b>-ī</b> meant “of the friend” or “the friends”. So, three suspects: <b>dative singular</b>, <b>genitive singular</b> or <b>nominative plural</b>." },
          { id: "verb", kind: "tap", mood: "search", target: 3, reveal: [3],
            say: "Rule one: <b>find the verb first.</b> Tap the verb in the sentence.",
            right: "<b>dat</b>, “gives”. Good eye!",
            wrong: "That one is a noun. The verb is the action word, and in Latin it usually comes last." },
          { id: "number", kind: "pick", mood: "think", eliminates: "nom",
            say: "<i>Dat</i> ends in <b>-t</b>, not <b>-nt</b>. So how many are giving?",
            choices: [{ label: "Just one", correct: true }, { label: "More than one" }],
            right: "Just one. So “the kings” cannot be the givers. One suspect ruled out!",
            wrong: "<b>-nt</b> would mean more than one, like <i>dant</i>. Plain <b>-t</b> means just one." },
          { id: "doer", kind: "tap", mood: "point", target: 0, reveal: [0],
            say: "So who gives? Tap the giver.",
            right: "<b>Rēgīna</b>, the queen. She is the doer: nominative.",
            wrong: "Look for the plain <b>-a</b> ending. That is the nominative singular." },
          { id: "object", kind: "tap", mood: "search", target: 2, reveal: [2],
            say: "What does she give? Tap it.",
            right: "<b>litterās</b>, a letter. In the plural, <i>litterae</i> is one letter that someone writes and sends.",
            wrong: "Look for the <b>-ās</b> ending. That is what gets the action." },
          { id: "chart", kind: "pick", mood: "think", eliminates: "gen",
            say: "Now the chart of <i>rēx</i>. Which ending means “of the king”?",
            choices: [{ label: "-is, as in rēgis", correct: true }, { label: "-ī, as in rēgī" }],
            right: "Yes: “of the king” is <i>rēgis</i>, with <b>-is</b>. So <i>rēgī</i> is not “of”. Another suspect ruled out!",
            wrong: "Look at the chart again: “of the king” is <i>rēgis</i>, with <b>-is</b>." },
          { id: "verdict", kind: "answer", mood: "proud", answer: "dat", reveal: [1],
            say: "Only one suspect is left. What is <b>rēgī</b>?",
            right: "Case closed! <b>rēgī</b> is dative: the queen gives a letter <b>to the king</b>.",
            wrong: "That suspect has been ruled out. Pick the one still standing." }
        ],
        outro: { mood: "proud", say: "That is my method: find the verb, the giver and the gift. In the third declension <b>-ī</b> is the one who receives, and <b>-is</b> is the owner. Now you try!" }
      },
      questions: [
        { id: "c7-end-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmer gives a gift <u>to the king</u>.”" + GAP_PROMPT,
          words: [n("Agricola", "nom", "agricola"), T(n("rēgī", "dat", "rēx")), n("dōnum", "acc", "dōnum"), P(v("dat", "dō", "gives"), ".")],
          translation: "The farmer gives a gift <b>to the king</b>.",
          options: forms(["rēgī", "rēgis", "rēge", "rēgibus"]), answer: "rēgī",
          whyNot: {
            "rēgis": "<i>Rēgis</i> means “of the king”. Here the king receives the gift.",
            "rēge": "<i>Rēge</i> is the ablative, “by, with, from the king”. A giving verb needs a receiver.",
            "rēgibus": "<i>Rēgibus</i> means “to the kings”: more than one. The farmer gives to one king."
          },
          clues: [
            { say: "In <i>rēgis</i>, <b>-is</b> means “of”.", eliminates: "rēgis" },
            { say: "One king: <b>-ibus</b> is the plural.", eliminates: "rēgibus" }
          ],
          why: "The king receives the gift: dative. The third declension’s dative singular ends in <b>-ī</b>, not in the <b>-ō</b> of <i>amīcō</i>: <i>rēg-</i> + <b>ī</b>, <b>rēgī</b>." },
        { id: "c7-end-2", type: "choice", shuffle: true,
          prompt: "Which case and number is <i>rēgis</i>?",
          options: caseNum([["gen", "singular", "of the king"], ["nom", "plural", "the kings (subject)"], ["dat", "singular", "to the king"], ["acc", "plural", "the kings (direct object)"]]), answer: "gen",
          whyNot: {
            nom: "“The kings” would be <i>rēgēs</i>. The <b>-s</b> of <i>rēgis</i> is not an English plural.",
            dat: "“To the king” would be <i>rēgī</i>, with <b>-ī</b>. <i>Rēgis</i> ends in <b>-is</b>.",
            acc: "The kings as the direct object would be <i>rēgēs</i> too, with <b>-ēs</b>. <i>Rēgis</i> has <b>-is</b>."
          },
          clues: [
            { say: "“The kings” would end in <b>-ēs</b>.", eliminates: "nom" },
            { say: "“To the king” would end in <b>-ī</b>.", eliminates: "dat" }
          ],
          why: "Read the ending: <b>-is</b>. In the third declension that is the genitive singular, “of”: <b>rēgis</b>, “of the king”. Not <i>rēgī</i>, the dative." },
        { id: "c7-end-3", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Hominēs", "nom", "homō"), T(n("pācem", "acc", "pāx")), P(v("amant", "amō", "(they) love"), ".")],
          translation: "People love <b>peace</b>.",
          options: jobs(["acc", "nom", "gen", "abl"]), answer: "acc",
          whyNot: {
            nom: "The ones who love are <i>Hominēs</i>, the people. <i>Pācem</i> is what they love.",
            gen: "“Of peace” would be <i>pācis</i>, with <b>-is</b>. <i>Pācem</i> ends in <b>-em</b>.",
            abl: "There is no <i>in</i>, <i>sine</i> or <i>sub</i>, and the ablative would be <i>pāce</i>."
          },
          clues: [
            { say: "<i>Amant</i> has its doers: <i>Hominēs</i>.", eliminates: "nom" },
            { say: "“Of peace” would end in <b>-is</b>.", eliminates: "gen" }
          ],
          why: "Ask what the people love: peace, the direct object. A third-declension noun that is not neuter takes <b>-em</b> for it: <b>pācem</b>." },
        { id: "c7-end-4", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puella", "nom", "puella"), POST(), T(n("virginēs", "acc", "virgō", { tag: "after post" })), P(v("errat", "errō", "wanders"), ".")],
          translation: "The girl wanders behind <b>the maidens</b>.",
          options: cases(["acc", "nom", "abl", "dat"]), answer: "acc",
          whyNot: {
            nom: "<i>Errat</i> has one doer: <i>Puella</i>. <b>-ēs</b> can be the subject, but not here.",
            abl: "<i>Post</i> takes the accusative, not the ablative. The ablative would be <i>virginibus</i>.",
            dat: "Nobody gives anything, and the dative would be <i>virginibus</i>."
          },
          clues: [
            { say: "<i>Errat</i> ends in <b>-t</b>: one doer, <i>Puella</i>.", eliminates: "nom" },
            { say: "<i>Post</i> takes the <b>accusative</b>, as <i>propter</i> does.", eliminates: "abl" }
          ],
          why: "Find the little word: <i>post</i>. It always takes the accusative. For more than one, a third-declension noun that is not neuter takes <b>-ēs</b>: <b>virginēs</b>." },
        { id: "c7-end-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The daughters <u>of the kings</u> have roses.”" + GAP_PROMPT,
          words: [n("Fīliae", "nom", "fīlia"), T(n("rēgum", "gen", "rēx")), n("rosās", "acc", "rosa"), P(v("habent", "habeō", "(they) have"), ".")],
          translation: "The daughters <b>of the kings</b> have roses.",
          options: forms(["rēgum", "rēgem", "rēgis", "rēgēs"]), answer: "rēgum",
          whyNot: {
            "rēgem": "<i>Rēgem</i> is one king, as the direct object. The English asks for “of the kings”: more than one, and an owner.",
            "rēgis": "<i>Rēgis</i> means “of the king”: just one.",
            "rēgēs": "<i>Rēgēs</i> is “the kings” as the subject or the object, not “of the kings”."
          },
          clues: [
            { say: "More than one king: not the singular <b>-is</b>.", eliminates: "rēgis" },
            { say: "<b>-ēs</b> is for the subject and the object. “Of” needs another ending.", eliminates: "rēgēs" }
          ],
          why: "Read the English: “of the kings”, more than one, so the genitive plural. In the third declension it is <b>-um</b>, not the <b>-ōrum</b> of <i>amīcōrum</i>: <b>rēgum</b>." },
        { id: "c7-end-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet gives books <u>to people</u>.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(n("hominibus", "dat", "homō")), n("librōs", "acc", "liber"), P(v("dat", "dō", "gives"), ".")],
          translation: "The poet gives books <b>to people</b>.",
          options: forms(["hominibus", "hominī", "hominēs", "hominum"]), answer: "hominibus",
          whyNot: {
            "hominī": "<i>Hominī</i> means “to a person”: just one. The English says “to people”, more than one.",
            "hominēs": "<i>Hominēs</i> is “people” as the subject or the object. Here the people receive.",
            "hominum": "<i>Hominum</i> means “of people”: in the third declension <b>-um</b> is the genitive plural. Here the people receive."
          },
          clues: [
            { say: "More than one person receives: not the singular <b>-ī</b>.", eliminates: "hominī" },
            { say: "In <i>hominum</i>, <b>-um</b> means “of”.", eliminates: "hominum" }
          ],
          why: "“To people” is the dative plural: <i>homin-</i> + <b>ibus</b>, <b>hominibus</b>. The third declension has <b>-ibus</b> where <i>amīcīs</i> has <b>-īs</b>." },
        { id: "c7-end-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Rēgēs", "nom", "rēx")), n("bellum", "acc", "bellum"), NON(), P(v("amant", "amō", "(they) love"), ".")],
          translation: "<b>Kings</b> do not love war.",
          options: jobs(["nom", "acc", "gen", "voc"]), answer: "nom",
          whyNot: {
            acc: "<i>Amant</i> needs more than one doer, and <i>bellum</i> is just one. So the kings do the loving.",
            gen: "“Of the kings” would be <i>rēgum</i>, with <b>-um</b>. <i>Rēgēs</i> has <b>-ēs</b>.",
            voc: "No <i>Ō</i> and no comma: nobody is called."
          },
          clues: [
            { say: "<i>Amant</i> ends in <b>-nt</b>: more than one doer. <i>Bellum</i> is one.", eliminates: "acc" },
            { say: "No <i>Ō</i> and no comma.", eliminates: "voc" }
          ],
          why: "<b>Rēgēs</b> is the subject, nominative plural. In this declension <b>-ēs</b> can be the subject or the object: here <i>amant</i> needs more than one doer." },
        { id: "c7-end-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), T(n("uxōrēs", "acc", "uxor")), n("agricolārum", "gen", "agricola"), P(v("vocat", "vocō", "calls"), ".")],
          translation: "The queen calls the farmers’ <b>wives</b>.",
          options: jobs(["acc", "nom", "gen", "dat"]), answer: "acc",
          whyNot: {
            nom: "<i>Vocat</i> has a lone <b>-t</b>: one doer, <i>Rēgīna</i>, the queen. <i>Uxōrēs</i> is more than one.",
            gen: "“Of the farmers” is <i>agricolārum</i>. The wives are the ones called.",
            dat: "Nobody gives anything, and “to the wives” would be <i>uxōribus</i>."
          },
          clues: [
            { say: "<i>Vocat</i> ends in <b>-t</b>: one doer, the queen.", eliminates: "nom" },
            { say: "“Of the farmers” is <i>agricolārum</i>.", eliminates: "gen" }
          ],
          why: "Ask whom the queen calls: the wives, the direct object. For more than one, a third-declension noun that is not neuter takes <b>-ēs</b>: <b>uxōrēs</b>." },
        { id: "c7-end-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys have healthy <u>bodies</u>.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), T(n("corpora", "acc", "corpus")), A(n("sāna", "acc", "sānus"), "corpora"), P(v("habent", "habeō", "(they) have"), ".")],
          translation: "The boys have healthy <b>bodies</b>.",
          options: forms(["corpora", "corpus", "corporī", "corporum"]), answer: "corpora",
          whyNot: {
            "corpus": "<i>Corpus</i> is one body. The boys have bodies, more than one.",
            "corporī": "<i>Corporī</i> is the dative, “to the body”. Nothing is given here, and the boys have more than one.",
            "corporum": "<i>Corporum</i> means “of the bodies”: in the third declension <b>-um</b> is the genitive plural. The bodies are what the boys have."
          },
          clues: [
            { say: "More than one body: the plural.", eliminates: "corpus" },
            { say: "In <i>corporum</i>, <b>-um</b> means “of”.", eliminates: "corporum" }
          ],
          why: "Ask what the boys have: bodies, the object, more than one. A neuter’s plural object ends in <b>-a</b>, like <i>sāna</i>: <b>corpora</b>. A neuter never takes <b>-ēs</b>." },
        { id: "c7-end-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Carmen", "acc", "carmen")), n("poētae", "gen", "poēta"), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We praise the poet’s <b>song</b>.",
          options: jobs(["acc", "nom", "gen", "abl"]), answer: "acc",
          whyNot: {
            nom: "<i>Laudāmus</i> ends in <b>-mus</b>: “we” praise. <i>Carmen</i> is neuter, so the subject and the object look the same.",
            gen: "The owner is <i>poētae</i>, “of the poet”.",
            abl: "There is no <i>in</i>, <i>sine</i> or <i>sub</i>, and the ablative would be <i>carmine</i>."
          },
          clues: [
            { say: "<i>Laudāmus</i> ends in <b>-mus</b>: “we” are the subject.", eliminates: "nom" },
            { say: "The owner is <i>poētae</i>.", eliminates: "gen" }
          ],
          why: "What do we praise? <b>Carmen</b>, the song: the direct object. A neuter like <i>carmen</i> has one form for the subject and the object." }
      ]
    },

    /* ============================ FILE 3 ============================ */
    {
      id: "c7-agree", n: 3, title: "Odd Pairs: magnus rēx",
      blurb: "Partners agree, but they don’t have to look alike.",
      briefing: [
        { mood: "wave",
          say: "An odd pair: <i>magnus rēx</i>. One ends in <b>-us</b>, the other in <b>-x</b>, and they are perfect partners." },
        { mood: "point", show: "recap",
          say: "A describing word agrees with its noun in <b>gender, number and case</b>, not in the look of the ending. Its endings come from <i>magnus</i>, <i>magna</i>, <i>magnum</i>: <i>magnum rēgem</i>, <i>magnō rēgī</i>, <i>magnī rēgis</i>." },
        { mood: "think",
          say: "Where does the gender come from? The entry. <i>Virtūs</i> is feminine: <i>magna virtūs</i>. <i>Corpus</i> is neuter: <i>magnum corpus</i>." },
        { mood: "point", point: "notebook",
          say: "In the <b>Notebook</b>, switch on <i>magnus</i> beside <i>rēx</i> in the chart. Let’s match some partners!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "magnus rēx: the great king" },
          { k: "gen", text: "magnī rēgis: of the great king" },
          { k: "dat", text: "magnō rēgī: to the great king" },
          { k: "acc", text: "magnum rēgem: the great king, as the object" },
          { k: "abl", text: "magnō rēge: by, with, from the great king" }
        ]
      },
      questions: [
        { id: "c7-agr-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The people praise the <u>great</u> king.”" + GAP_PROMPT,
          words: [n("Populus", "nom", "populus"), T(A(n("magnum", "acc", "magnus"), "rēgem")), n("rēgem", "acc", "rēx"), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The people praise the <b>great</b> king.",
          options: forms(["magnum", "magnus", "magnō", "magnī"]), answer: "magnum",
          whyNot: {
            "magnus": "<i>Magnus</i> is the subject’s form. The king gets the praise, so his partner is accusative too.",
            "magnō": "<i>Magnō</i> means “to” or “by, with, from”. It would go with <i>rēgī</i> or <i>rēge</i>.",
            "magnī": "<i>Magnī</i> is “of” or more than one. It would go with <i>rēgis</i>, “of the king”, not with <i>rēgem</i>."
          },
          clues: [
            { say: "The king gets the praise: he is the object. His partner is accusative too.", eliminates: "magnus" },
            { say: "<i>Rēgem</i> is not “to” or “by, with, from”.", eliminates: "magnō" }
          ],
          why: "<i>Rēgem</i> is masculine, singular, accusative, and so is <b>magnum</b>. <i>Magnus</i> has no <b>-em</b>: partners agree, but they don’t have to look alike." },
        { id: "c7-agr-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen calls the <u>good</u> king’s daughter.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), n("fīliam", "acc", "fīlia"), T(A(n("bonī", "gen", "bonus"), "rēgis")), n("rēgis", "gen", "rēx"), P(v("vocat", "vocō", "calls"), ".")],
          translation: "The queen calls the <b>good</b> king’s daughter.",
          options: forms(["bonī", "bonus", "bonō", "bonīs"]), answer: "bonī",
          whyNot: {
            "bonus": "<i>Bonus</i> is the subject’s form. The king here is the owner: “of”.",
            "bonō": "<i>Bonō</i> means “to” or “by, with, from”. “Of” in <i>bonus</i> is <b>-ī</b>.",
            "bonīs": "<i>Bonīs</i> is plural, “to” or “by, with, from”. <i>Bonus</i> does not copy the <b>-is</b> of <i>rēgis</i>."
          },
          clues: [
            { say: "<i>Bonīs</i> is plural, and there is one king.", eliminates: "bonīs" },
            { say: "“Of” in <i>bonus</i> is not <b>-ō</b>.", eliminates: "bonō" }
          ],
          why: "<i>Rēgis</i> is masculine, singular, genitive, and so is <b>bonī</b>: “of the good king”. Not <i>bonam</i>: that would go with <i>fīliam</i>." },
        { id: "c7-agr-3", type: "choice", shuffle: true, gap: true,
          prompt: "“We give a gift to a <u>good</u> man.”" + GAP_PROMPT,
          words: [n("Hominī", "dat", "homō"), T(A(n("bonō", "dat", "bonus"), "hominī")), n("dōnum", "acc", "dōnum"), P(v("damus", "dō", "we give"), ".")],
          translation: "We give a gift to a <b>good</b> man.",
          options: forms(["bonō", "bonī", "bonum", "bonae"]), answer: "bonō",
          whyNot: {
            "bonī": "<i>Bonī</i> copies the <b>-ī</b> of <i>hominī</i>, but in <i>bonus</i> an <b>-ī</b> means “of”, or more than one.",
            "bonum": "<i>Bonum</i> would go with <i>dōnum</i>, “a good gift”. Here the good one is the man who receives it.",
            "bonae": "<i>Bonae</i> is feminine. <i>Homō</i> is masculine."
          },
          clues: [
            { say: "In <i>bonus</i> an <b>-ī</b> is “of” or more than one, not “to”.", eliminates: "bonī" },
            { say: "<i>Homō</i> is masculine.", eliminates: "bonae" }
          ],
          why: "<i>Hominī</i> is masculine, singular, dative, and so is <b>bonō</b>: “to a good man”. In <i>bonus</i> the dative ends in <b>-ō</b>." },
        { id: "c7-agr-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl has <u>great</u> courage.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(A(n("magnam", "acc", "magnus"), "virtūtem")), n("virtūtem", "acc", "virtūs"), P(v("habet", "habeō", "has"), ".")],
          translation: "The girl has <b>great</b> courage.",
          options: forms(["magnam", "magnum", "magna", "magnās"]), answer: "magnam",
          whyNot: {
            "magnum": "<i>Magnum</i> is masculine or neuter. <i>Virtūs</i> is feminine, although it ends in <b>-ūs</b>.",
            "magna": "<i>Magna</i> is the subject’s form. The courage is what the girl has.",
            "magnās": "<i>Magnās</i> is plural, and <i>virtūtem</i> is singular."
          },
          clues: [
            { say: "<i>Virtūs</i> is feminine, whatever its ending.", eliminates: "magnum" },
            { say: "<i>Virtūtem</i> is singular.", eliminates: "magnās" }
          ],
          why: "<i>Virtūtem</i> is feminine, singular, accusative, and so is <b>magnam</b>. <i>Magnus</i> has no <b>-em</b>: its feminine accusative ends in <b>-am</b>." },
        { id: "c7-agr-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor has a <u>healthy</u> body.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), n("corpus", "acc", "corpus"), T(A(n("sānum", "acc", "sānus"), "corpus")), P(v("habet", "habeō", "has"), ".")],
          translation: "The sailor has a <b>healthy</b> body.",
          options: forms(["sānum", "sānus", "sānam", "sānī"]), answer: "sānum",
          whyNot: {
            "sānus": "<i>Sānus</i> copies the <b>-us</b> of <i>corpus</i>. But <i>corpus</i> is neuter, and <i>sānus</i> is masculine.",
            "sānam": "<i>Sānam</i> is feminine. <i>Corpus</i> is neuter.",
            "sānī": "<i>Sānī</i> is “of”, or more than one. The sailor has one body."
          },
          clues: [
            { say: "<i>Corpus</i> is neuter: its partner takes the neuter ending.", eliminates: "sānus" },
            { say: "<i>Corpus</i> is not feminine.", eliminates: "sānam" }
          ],
          why: "<i>Corpus</i> is neuter, singular, accusative, and so is <b>sānum</b>. A partner of <i>corpus</i> never copies its <b>-us</b>." },
        { id: "c7-agr-6", type: "choice", shuffle: true,
          prompt: "Which phrase means “new songs”?",
          options: forms(["nova carmina", "novae carmina", "novī carmina", "nova carmen"]), answer: "nova carmina",
          whyNot: {
            "novae carmina": "<i>Novae</i> is feminine. The <b>-a</b> of <i>carmina</i> is the neuter plural, not a feminine <b>-a</b>.",
            "novī carmina": "<i>Novī</i> is masculine, or “of”. <i>Carmen</i> is neuter.",
            "nova carmen": "<i>Carmen</i> is one song. “Songs” is <i>carmina</i>."
          },
          clues: [
            { say: "“Songs”: more than one.", eliminates: "nova carmen" },
            { say: "<i>Carmen</i> is neuter, not masculine.", eliminates: "novī carmina" }
          ],
          why: "<i>Carmina</i> is neuter plural, and so is <b>nova</b>: <b>nova carmina</b>. Here both end in <b>-a</b>, the neuter plural." },
        { id: "c7-agr-7", type: "choice", shuffle: true,
          prompt: "Which phrase means “of the good wife”?",
          options: forms(["bonae uxōris", "bonī uxōris", "bonae uxōrēs", "bonīs uxōris"]), answer: "bonae uxōris",
          whyNot: {
            "bonī uxōris": "<i>Bonī</i> is masculine. <i>Uxor</i> ends like <i>amor</i>, but a wife is feminine.",
            "bonae uxōrēs": "<i>Uxōrēs</i> is plural, “wives”, as the subject or the object. “Of the wife” is <i>uxōris</i>.",
            "bonīs uxōris": "<i>Bonīs</i> is plural, “to” or “by, with, from”. It does not agree with <i>uxōris</i>."
          },
          clues: [
            { say: "The noun keeps its own declension: “of the wife” is <i>uxōris</i>.", eliminates: "bonae uxōrēs" },
            { say: "<i>Uxor</i> is feminine.", eliminates: "bonī uxōris" }
          ],
          why: "<i>Uxōris</i> is feminine, singular, genitive, and so is <b>bonae</b>: <b>bonae uxōris</b>. The noun keeps its own ending, <b>-is</b>, and the describing word keeps its own, <b>-ae</b>." },
        { id: "c7-agr-8", type: "choice", shuffle: true,
          prompt: "Change <i>magna virtūs</i> to the <b>ablative plural</b>.",
          options: forms(["magnīs virtūtibus", "magnā virtūte", "magnīs virtūtum", "magnae virtūtēs"]), answer: "magnīs virtūtibus",
          whyNot: {
            "magnā virtūte": "That is the ablative <b>singular</b>. The plural is asked.",
            "magnīs virtūtum": "<i>Virtūtum</i> is the genitive plural, “of”. It does not agree with <i>magnīs</i>.",
            "magnae virtūtēs": "<i>Virtūtēs</i> is the nominative or accusative plural. The ablative plural ends in <b>-ibus</b>."
          },
          clues: [
            { say: "The plural is asked: more than one.", eliminates: "magnā virtūte" },
            { say: "In the third declension <b>-ēs</b> is for the subject or the object.", eliminates: "magnae virtūtēs" }
          ],
          why: "<b>magnīs virtūtibus</b>: <i>magnus</i> keeps its own ablative plural, <b>-īs</b>, and <i>virtūs</i> takes the third declension’s <b>-ibus</b>." },
        { id: "c7-agr-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Labor", "nom", "labor"), A(n("noster", "nom", "noster"), "labor"), v("est", "sum", "is"), T(P(n("magnus", "pred", "magnus", { tag: "adjective" }), "."))],
          translation: "Our work is <b>great</b>.",
          options: adjJobs(["pred", "nom", "acc", "gen"]), answer: "pred",
          whyNot: {
            nom: "The subject is <i>Labor</i>, our work. <i>Magnus</i> says what it is.",
            acc: "<i>Est</i> takes no direct object. And that would be <i>magnum</i>.",
            gen: "<i>Magnus</i> is not “of”: it says what the work is."
          },
          clues: [
            { say: "<i>Est</i> is a form of <i>sum</i>: no direct object.", eliminates: "acc" },
            { say: "The subject is <i>Labor</i>. One subject is enough.", eliminates: "nom" }
          ],
          why: "<b>Magnus</b> says what the work is: nominative, like <i>Labor</i>. <i>Labor</i> is masculine, so its partner is <i>magnus</i>." },
        { id: "c7-agr-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The times are <u>bad</u>.”" + GAP_PROMPT,
          words: [n("Tempora", "nom", "tempus"), v("sunt", "sum", "(they) are"), T(P(PR(n("mala", "pred", "malus"), "tempora", "are"), "."))],
          translation: "The times are <b>bad</b>.",
          options: forms(["mala", "malī", "malae", "malus"]), answer: "mala",
          whyNot: {
            "malī": "<i>Malī</i> is masculine. <i>Tempus</i> is neuter, although it ends in <b>-us</b>.",
            "malae": "<i>Malae</i> is feminine. The <b>-a</b> of <i>tempora</i> is the neuter plural.",
            "malus": "<i>Malus</i> is for one. <i>Sunt</i> and <i>tempora</i> are plural."
          },
          clues: [
            { say: "<i>Tempus</i> is neuter.", eliminates: "malī" },
            { say: "<i>Sunt</i>: more than one.", eliminates: "malus" }
          ],
          why: "<i>Tempora</i> is neuter, plural, nominative, and so is <b>mala</b>. After <i>sunt</i> the describing word is nominative, like the subject." }
      ]
    },

    /* ============================ FILE 4 ============================ */
    {
      id: "c7-final", n: 4, title: "Final Files: Chapter 7",
      blurb: "post, sub, audeō and the jobs, mixed.",
      briefing: [
        { mood: "wave", show: "recap",
          say: "Every job you know, now with third-declension nouns." },
        { mood: "point",
          say: "Two new little words. <i>Post</i> takes the <b>accusative</b>: <i>post labōrem</i>, “after work”. <i>Sub</i> takes the <b>ablative</b> when something stays under, <i>sub caelō</i>, and the <b>accusative</b> when something moves to the foot of it." },
        { mood: "think",
          say: "And a new verb: <i>audeō</i>, “dare”. It goes like <i>moneō</i>, and like <i>possum</i> it can take an infinitive: <i>vocāre audent</i>, “they dare to call”." },
        { mood: "search", say: "Read each sentence whole. Then question the highlighted word." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "Subject: rēx. The same form calls someone: Ō rēx!" },
          { k: "gen", text: "Possession: rēgis, of the king" },
          { k: "dat", text: "Indirect object: rēgī, to the king" },
          { k: "acc", text: "Direct object, or after post: post labōrem" },
          { k: "abl", text: "By, with, from, or after sub (staying): sub caelō" }
        ]
      },
      questions: [
        { id: "c7-fin-1", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Agricolae", "nom", "agricola"), POST(), T(n("labōrem", "acc", "labor", { tag: "after post" })), P(v("cēnābunt", "cēnō", "(they) will dine"), ".")],
          translation: "The farmers will dine after <b>work</b>.",
          options: cases(["acc", "abl", "dat", "nom"]), answer: "acc",
          whyNot: {
            abl: "<i>In</i> and <i>sine</i> take the ablative, but <i>post</i> takes the accusative.",
            dat: "Nobody receives anything, and the dative would be <i>labōrī</i>.",
            nom: "The diners are <i>Agricolae</i>, the farmers. <i>Labōrem</i> stands after <i>post</i>."
          },
          clues: [
            { say: "<i>Post</i> takes the <b>accusative</b>, as <i>propter</i> does.", eliminates: "abl" },
            { say: "The ones who will dine are <i>Agricolae</i>.", eliminates: "nom" }
          ],
          why: "Find the little word before it: <i>post</i>. It always takes the accusative, and a third-declension noun that is not neuter takes <b>-em</b>: <b>labōrem</b>." },
        { id: "c7-fin-2", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Nauta", "nom", "nauta"), SUB(), T(n("caelō", "abl", "caelum", { tag: "after sub" })), P(v("cēnat", "cēnō", "dines"), ".")],
          translation: "The sailor dines under <b>the sky</b>.",
          options: cases(["abl", "acc", "dat", "gen"]), answer: "abl",
          whyNot: {
            acc: "<i>Sub</i> takes the accusative only when someone moves to the foot of something. The sailor stays where he is.",
            dat: "Nobody gives anything. The <b>-ō</b> after <i>sub</i> is not a receiver.",
            gen: "“Of the sky” would be <i>caelī</i>. After <i>sub</i> comes the accusative or the ablative, never the genitive."
          },
          clues: [
            { say: "The sailor stays where he is: nothing moves.", eliminates: "acc" },
            { say: "The <b>-ō</b> after <i>sub</i> is not someone who receives.", eliminates: "dat" }
          ],
          why: "Ask: does anyone move? The sailor stays and dines. <i>Sub</i> takes the ablative for staying, the accusative for moving: <b>caelō</b>, “under the sky”." },
        { id: "c7-fin-3", type: "choice", shuffle: true,
          prompt: "<i>Sub</i> takes the accusative when someone moves to a place. Which phrase means “(going) to the foot of the gate”?",
          options: forms(["sub portam", "sub portā", "post portam", "sub porta"]), answer: "sub portam",
          whyNot: {
            "sub portā": "<i>Sub portā</i> is “under the gate”, staying there. Nobody moves.",
            "post portam": "<i>Post portam</i> is “behind the gate” or “after the gate”: another little word.",
            "sub porta": "<i>Porta</i> is the nominative. After <i>sub</i> comes the accusative or the ablative."
          },
          clues: [
            { say: "Going there means moving: not the ablative, which is for staying.", eliminates: "sub portā" },
            { say: "“To the foot of” is <i>sub</i>, not <i>post</i>.", eliminates: "post portam" }
          ],
          why: "Does someone move? Yes: “going”. So <i>sub</i> takes the accusative: <b>sub portam</b>." },
        { id: "c7-fin-4", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [O(), T(n("rēx", "voc", "rēx")), P(A(n("bone", "voc", "bonus"), "rēx"), ","), n("patriam", "acc", "patria"), P(v("servā", "servō", "save!"), "!")],
          translation: "O good <b>king</b>, save the country!",
          options: jobs(["voc", "nom", "acc", "gen"]), answer: "voc",
          whyNot: {
            nom: "<i>Rēx</i> looks like a subject, but <i>servā</i> is an order to the one spoken to.",
            acc: "What gets saved is <i>patriam</i>, the country.",
            gen: "“Of the king” would be <i>rēgis</i>. After <i>Ō</i>, the king is the one spoken to."
          },
          clues: [
            { say: "<i>Servā</i> is an order: “save!” It speaks to someone.", eliminates: "nom" },
            { say: "What gets saved is <i>patriam</i>.", eliminates: "acc" }
          ],
          why: "<i>Ō rēx bone</i>: the king is spoken to. A third-declension vocative is the same as the nominative: <b>rēx</b>. Its partner is <i>bone</i>, as in <i>amīce</i>." },
        { id: "c7-fin-5", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Virginēs", "nom", "virgō"), T(n("rēgem", "acc", "rēx")), INF("vocāre", "vocō", "to call"), NON(), P(v("audent", "audeō", "(they) dare"), ".")],
          translation: "The maidens do not dare to call <b>the king</b>.",
          options: jobs(["acc", "nom", "dat", "gen"]), answer: "acc",
          whyNot: {
            nom: "The ones who dare are <i>Virginēs</i>, the maidens. The king does not dare: he gets called.",
            dat: "Nobody gives anything, and “to the king” would be <i>rēgī</i>.",
            gen: "“Of the king” would be <i>rēgis</i>, with <b>-is</b>. <i>Rēgem</i> ends in <b>-em</b>."
          },
          clues: [
            { say: "<i>Audent</i> has its doers: <i>Virginēs</i>.", eliminates: "nom" },
            { say: "“To the king” would end in <b>-ī</b>.", eliminates: "dat" }
          ],
          why: "Ask whom the maidens do not dare to call: the king, the direct object. A third-declension noun that is not neuter takes <b>-em</b>: <b>rēgem</b>." },
        { id: "c7-fin-6", type: "choice", shuffle: true, prompt: FORM_PROMPT,
          words: [CRAS(true), n("puer", "nom", "puer"), n("carmen", "acc", "carmen"), INF("laudāre", "laudō", "to praise"), P(VT("audēbit", "audeō", "dare", "future"), ".")],
          translation: "Tomorrow the boy <b>will dare</b> to praise the song.",
          options: cells([["fut.3s", "he / she / it will dare"], ["impf.3s", "he / she / it was daring"], ["pres.3s", "he / she / it dares"], ["fut.3p", "they will dare"]]), answer: "fut.3s",
          whyNot: {
            "impf.3s": "The imperfect would be <i>audēbat</i>, with <b>-bā-</b>. <i>Crās</i> means “tomorrow”.",
            "pres.3s": "The present would be <i>audet</i>, with no <b>-bi-</b>. <i>Crās</i> points to the future.",
            "fut.3p": "“They will dare” would be <i>audēbunt</i>. One boy: <b>-t</b>."
          },
          clues: [
            { say: "<i>Crās</i> means “tomorrow”, and the verb has <b>-bi-</b>.", eliminates: "impf.3s" },
            { say: "One boy, and the verb ends in <b>-t</b>.", eliminates: "fut.3p" }
          ],
          why: "Read the letters before the ending: in verbs like <i>moneō</i>, <b>-bi-</b> marks the future. A lone <b>-t</b> is “he / she / it”: <b>audēbit</b>." },
        { id: "c7-fin-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher praises the student’s <u>letter</u> (the kind people write and send).”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), T(n("litterās", "acc", "litterae")), n("discipulī", "gen", "discipulus"), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The teacher praises the student’s <b>letter</b>.",
          options: forms(["litterās", "litteram", "litterae", "litterārum"]), answer: "litterās",
          whyNot: {
            "litteram": "<i>Litteram</i> is one letter of the alphabet, like A or B. A letter that people write and send is a plural word.",
            "litterae": "As a plural, <i>litterae</i> is the subject’s form. The letter gets the praise: it is the object, so <b>-ās</b>.",
            "litterārum": "<i>Litterārum</i> means “of the letters”. The owner here is <i>discipulī</i>; the letter gets the praise."
          },
          clues: [
            { say: "A letter that people write and send is a plural word in Latin, although it is one letter.", eliminates: "litteram" },
            { say: "The letter gets the praise: it is the object.", eliminates: "litterae" }
          ],
          why: "<i>Litterae</i>, in the plural, is one letter that people write and send. It gets the praise: <b>litterās</b>, accusative plural." },
        { id: "c7-fin-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Mōrēs", "nom", "mōs"), T(n("cīvitātis", "gen", "cīvitās")), A(n("nostrae", "gen", "noster"), "cīvitātis"), v("sunt", "sum", "(they) are"), P(PR(n("bonī", "pred", "bonus"), "mōrēs", "are"), ".")],
          translation: "The customs <b>of our state</b> are good.",
          options: jobs(["gen", "nom", "dat", "abl"]), answer: "gen",
          whyNot: {
            nom: "The subject is <i>Mōrēs</i>, the customs. This <b>-is</b> is not a subject’s ending.",
            dat: "“To the state” would be <i>cīvitātī</i>, with <b>-ī</b>. <i>Cīvitātis</i> has <b>-is</b>.",
            abl: "There is no <i>in</i>, <i>sine</i> or <i>sub</i>, and the ablative would be <i>cīvitāte</i>."
          },
          clues: [
            { say: "The subject is <i>Mōrēs</i>: <i>sunt</i> needs more than one.", eliminates: "nom" },
            { say: "“To the state” would end in <b>-ī</b>.", eliminates: "dat" }
          ],
          why: "Whose customs? The state’s: <b>cīvitātis</b>, genitive singular, “of the state”. <i>Nostrae</i> is its partner, feminine like <i>cīvitās</i>." },
        { id: "c7-fin-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [SINE(true), T(n("pāce", "abl", "pāx", { tag: "after sine" })), n("cīvitās", "nom", "cīvitās"), INF("valēre", "valeō", "to be strong"), NON(), P(v("potest", "possum", "can"), ".")],
          translation: "Without <b>peace</b> a state cannot be strong.",
          options: jobs(["abl", "dat", "acc", "voc"]), answer: "abl",
          whyNot: {
            dat: "“To peace” would be <i>pācī</i>. <i>Sine</i> takes the ablative.",
            acc: "<i>Valēre</i> takes no direct object, and the accusative would be <i>pācem</i>.",
            voc: "Nobody is spoken to: there is no <i>Ō</i>."
          },
          clues: [
            { say: "Nobody is spoken to: there is no <i>Ō</i>.", eliminates: "voc" },
            { say: "<i>Valēre</i>, “to be strong”, takes no direct object.", eliminates: "acc" }
          ],
          why: "Find the little word: <i>sine</i>. It takes the ablative, and on a noun like <i>pāx</i> the ablative singular ends in <b>-e</b>: <b>pāce</b>, “without peace”." },
        { id: "c7-fin-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), n("fīliō", "dat", "fīlius"), A(n("novum", "acc", "novus"), "nōmen"), T(n("nōmen", "acc", "nōmen")), P(v("dabit", "dō", "will give"), ".")],
          translation: "The queen will give a new <b>name</b> to her son.",
          options: jobs(["acc", "nom", "dat", "gen"]), answer: "acc",
          whyNot: {
            nom: "The giver is <i>Rēgīna</i>, the queen. <i>Nōmen</i> is neuter, so the subject and the object look the same.",
            dat: "The one who receives is <i>fīliō</i>, the son.",
            gen: "“Of the name” would be <i>nōminis</i>, with <b>-is</b>. The name is what the queen gives."
          },
          clues: [
            { say: "The giver is <i>Rēgīna</i>.", eliminates: "nom" },
            { say: "<i>Fīliō</i> is the one who receives.", eliminates: "dat" }
          ],
          why: "What will the queen give? A new name: <b>nōmen</b>, the direct object. A neuter has one form for the subject and the object." }
      ]
    }
  ];

  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["7"] = {
    chapter: 7,
    grade: 6,
    title: "Third declension: <i>rēx</i>, <i>virtūs</i>, <i>corpus</i>",
    bookTitle: "Third Declension Nouns",
    jobs: JOBS,
    method: [
      { title: "Read the entry", text: "Learn three things: the nominative, the genitive and the gender, as in rēx, rēgis, m." },
      { title: "Find the base", text: "Take -is off the genitive: rēgis gives rēg-. The nominative does not always show the base." },
      { title: "Add the ending", text: "Ask what job the word does, then put that case’s ending on the base: rēg- and -em make rēgem." }
    ],
    /* the chart of the book's chapter 7: rēx is the model noun; virtūs is feminine, homō masculine, corpus neuter */
    charts: [
      { id: "d3", title: "3rd declension",
        note: "The base comes from the genitive: <i>rēgis</i>, <i>rēg-</i>. A neuter like <i>corpus</i> has one form for the nominative and the accusative, and <b>-a</b> in the plural. A describing word keeps its own endings: <i>magnus rēx</i>, <i>magna virtūs</i>, <i>magnum corpus</i>.",
        models: [
          { word: "rēx", meaning: "king", gender: "m",
            forms: { nom: ["rēx|", "rēg|ēs"], gen: ["rēg|is", "rēg|um"], dat: ["rēg|ī", "rēg|ibus"], acc: ["rēg|em", "rēg|ēs"], abl: ["rēg|e", "rēg|ibus"], voc: ["rēx|", "rēg|ēs"] } },
          { word: "virtūs", meaning: "courage", gender: "f",
            forms: { nom: ["virtūs|", "virtūt|ēs"], gen: ["virtūt|is", "virtūt|um"], dat: ["virtūt|ī", "virtūt|ibus"], acc: ["virtūt|em", "virtūt|ēs"], abl: ["virtūt|e", "virtūt|ibus"], voc: ["virtūs|", "virtūt|ēs"] } },
          { word: "homō", meaning: "human being", gender: "m",
            forms: { nom: ["homō|", "homin|ēs"], gen: ["homin|is", "homin|um"], dat: ["homin|ī", "homin|ibus"], acc: ["homin|em", "homin|ēs"], abl: ["homin|e", "homin|ibus"], voc: ["homō|", "homin|ēs"] } },
          { word: "corpus", meaning: "body", gender: "n",
            forms: { nom: ["corpus|", "corpor|a"], gen: ["corpor|is", "corpor|um"], dat: ["corpor|ī", "corpor|ibus"], acc: ["corpus|", "corpor|a"], abl: ["corpor|e", "corpor|ibus"], voc: ["corpus|", "corpor|a"] } }
        ],
        adjective: { word: "magnus", meaning: "great, big", gender: "m",
          forms: { nom: ["magn|us", "magn|ī"], gen: ["magn|ī", "magn|ōrum"], dat: ["magn|ō", "magn|īs"], acc: ["magn|um", "magn|ōs"], abl: ["magn|ō", "magn|īs"], voc: ["magn|e", "magn|ī"] } } }
    ],
    /* the Notebook's word list: every word of chapter 7, and every older word of the sentences and questions */
    wordList: {
      intro: "Every Latin word of chapter 7, and every older word that the sentences and questions of these case files use, with its full dictionary entry. For a noun: the word, its genitive, its gender (m. = masculine, f. = feminine, n. = neuter) and its meaning. For a describing word: its three forms. For a verb: its principal parts. For a little word like post or sub: the case it takes.",
      groups: [
        { title: "Chapter 7: nouns (third declension)", items: [
          { la: "amor, amōris", note: "m.", en: "love" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "cīvitās, cīvitātis", note: "f.", en: "state, citizenship" },
          { la: "corpus, corporis", note: "n.", en: "body" },
          { la: "homō, hominis", note: "m.", en: "human being, man" },
          { la: "labor, labōris", note: "m.", en: "labor, work, toil; a work, production" },
          { la: "mōs, mōris", note: "m.", en: "habit, custom, manner" },
          { la: "mōrēs, mōrum", note: "m. (pl.)", en: "habits, morals, character" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "uxor, uxōris", note: "f.", en: "wife" },
          { la: "virgō, virginis", note: "f.", en: "maiden, virgin" },
          { la: "virtūs, virtūtis", note: "f.", en: "manliness, courage; excellence, character, worth, virtue" }
        ] },
        { title: "Chapter 7: nouns (first declension)", items: [
          { la: "littera, litterae", note: "f.", en: "a letter of the alphabet" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "terra, terrae", note: "f.", en: "earth, ground, land, country" }
        ] },
        { title: "Chapter 7: other words", items: [
          { la: "novus, nova, novum", en: "new; strange" },
          { la: "post (+acc.)", en: "after, behind" },
          { la: "sub (+abl., with verbs of rest)", en: "under, up under, close to (the foot of): staying there" },
          { la: "sub (+acc., with verbs of motion)", en: "under, up under, close to (the foot of): moving there" },
          { la: "audeō, audēre, ausus sum", en: "to dare (it goes like <i>moneō</i>)" },
          { la: "necō, necāre, necāvī, necātum", en: "to murder, to kill" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "patria, patriae", note: "f.", en: "fatherland, native land, (one’s) country" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rosa, rosae", note: "f.", en: "rose" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "bellum, bellī", note: "n.", en: "war" },
          { la: "caelum, caelī", note: "n.", en: "sky, heaven" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "populus, populī", note: "m.", en: "the people, a people, a nation" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "malus, mala, malum", en: "bad, wicked, evil" },
          { la: "noster, nostra, nostrum", en: "our, ours" },
          { la: "sānus, sāna, sānum", en: "sound, healthy, sane" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "cēnō, cēnāre, cēnāvī, cēnātum", en: "to dine" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "errō, errāre, errāvī, errātum", en: "to wander; to err, to go astray, to make a mistake" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "valeō, valēre, valuī, valitūrum", en: "to be strong, to have power; to be well" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "crās", en: "tomorrow" },
          { la: "nōn", en: "not" },
          { la: "Ō", en: "O! (calling out to someone)" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
