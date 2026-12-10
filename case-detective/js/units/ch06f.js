/*!
 * Case Detective: the semester final review of Wheelock's chapters 1 to 6 (6th grade, Latin IA), add-on "6f".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["6f"] and has no other effect. The game loads it with the files
 * of chapter 6 (chapter 6's entry in js/courses.js names it in more) and adds its files after them: after the
 * chapter's own files and after "Say It in English" ("6t") and "Say It in Latin" ("6l"), since the letter f
 * ranks after s, t and l (game.js, moreKeyRank).
 *
 * Strings named say / why / usual / prompt / translation, and the texts in whyNot, may contain the inline tags
 * <b>, <i> and <u> only. Everything else is plain text: file titles and blurbs, recap items, option labels and
 * subs, the tiles, a word's g, en and f.
 *
 * Shape: the files have the shape of the files of CD_DATA (see the header of js/data.js): questions of type
 * 'choice' (some with the one-gap chart of js/verbdrill.js), and in the mock paper four tile questions of type
 * 'sentence' with kind 'translate' (two from Latin into English, two from English into Latin, as in the files
 * "Say It in English" and "Say It in Latin" of js/units/ch0Nt.js and ch0Nl.js).
 *
 * CD_MORE["6f"] = {
 *   chapter: 6, grade: 6,
 *   files: [
 *     c6-fwords  Semester Final: The Words. The vocabulary sheets of chapters 1 to 6 the way the class's
 *                vocabulary quizzes ask them: a noun with its gender, a verb's "I ___" (first principal part)
 *                against its "to ___" (second principal part), a full entry, the four principal parts, the
 *                indeclinable satis, and the look-alikes and slips of the class's sheets (liber and līber, ubi
 *                and ibi, dē "about", paucī "few", -que, deābus, īnsidiae, quārē, pulcher). 16 questions.
 *     c6-fmock   Semester Final: Mock Paper. A paper on chapters 1 to 5 and chapter 6's words, in five parts
 *                like the class's quizzes and tests: Part 1 sounds (3), Part 2 words (4), Part 3 charts and
 *                endings (6: the present of errō and of sum in a chart, a noun with its describing word in the
 *                dative, vocative, genitive and ablative), Part 4 the future and the imperfect (4), Part 5
 *                sentences both ways (4 tile questions). "marks" holds the points of each question in order:
 *                1 in parts 1 to 4, 2 in part 5, 25 in all.
 *   ]
 * }
 *
 * The verb questions of the mock paper's parts 3 and 4 are the game's own: CD_VERB_DRILL.question() made them
 * from the checked verb table (js/verbs.js), and only their ids were changed (c6-fmock-8, -9, -14 to -17).
 *
 * Words: chapters 1 to 6 of the vocabulary file only, every lemma a headword of that file letter for letter,
 * macrons as the book prints them; the sentences use the forms of chapters 1 to 5 (the present, imperfect and
 * future of the first and second conjugations and of sum; the first and second declensions). Every question and
 * sentence is the game's own; none is copied from a class's sheet.
 * Option keys: a Latin card's key is its form or entry (latin: true); an English card has a short key of its own.
 */
(function (root) {
  "use strict";

  /* ---------------------------------------------------------------- options */
  /** Latin cards: the key is the form or entry itself */
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /** English cards: [key, label] */
  function says(list) { return list.map(function (x) { return { k: x[0], label: x[1] }; }); }

  /* ----------------------------------------------------------- tile questions */
  /** a word: form, job (case key, "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** Latin into English: id, words, right tiles [[t, w]], the translation, decoys [[t, w, k, say]], order [k, say],
      clues, why */
  function toEn(id, words, tiles, translation, decoys, order, clues, why) {
    return { id: id, type: "sentence", kind: "translate", shuffle: true, prompt: "What does it say? Tap the words in order.",
      words: words, tiles: tiles.map(function (x) { return { t: x[0], w: x[1] }; }), translation: translation,
      decoys: decoys.map(function (x) { return { t: x[0], w: x[1], k: x[2], say: x[3] }; }),
      order: { k: order[0], say: order[1] }, clues: clues, why: why };
  }
  /** English into Latin: id, the English, words, decoys [[t, w, f, k, say]], order [k, say] or null, usual, clues, why */
  function toLa(id, english, words, decoys, order, usual, clues, why) {
    var o = { id: id, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: "Say it in Latin. Tap the words in order.",
      translation: english, words: words,
      decoys: decoys.map(function (x) { return { t: x[0], w: x[1], f: x[2], k: x[3], say: x[4] }; }) };
    if (order) { o.order = { k: order[0], say: order[1] }; }
    o.usual = usual;
    o.clues = clues;
    o.why = why;
    return o;
  }

  var FILES = [

    /* ============================ FILE 7: THE WORDS ============================ */
    {
      id: "c6-fwords", n: 7, title: "Semester Final: The Words",
      blurb: "The words of chapters 1 to 6, the way your vocabulary quizzes ask them.",
      briefing: [
        { mood: "wave",
          say: "A semester final is coming! It asks the words of chapters 1 to 6, the way your vocabulary quizzes do." },
        { mood: "point", show: "recap",
          say: "Give a noun with its gender: <i>agricola, agricolae, m.</i> Tell a verb’s “I ___” from its “to ___”: <i>cēnō</i> is “I dine”, <i>cēnāre</i> is “to dine”." },
        { mood: "think",
          say: "Watch the look-alikes: <i>liber</i> and <i>līber</i>, <i>ubi</i> and <i>ibi</i>. And the slips: <i>paucī</i> is “few”, and <i>dē</i> is often “about”." },
        { mood: "proud", say: "Every word here is on your vocabulary sheets. Good luck, detective!" }
      ],
      recap: {
        kind: "signs", heading: "What a vocabulary quiz wants",
        items: [
          { sign: "m.", tense: "a noun with its gender: m., f. or n.", example: "agricola, agricolae, m.", meaning: "farmer", endings: "" },
          { sign: "-ō", tense: "“I ___”: the first principal part", example: "cēnō", meaning: "I dine", endings: "" },
          { sign: "-re", tense: "“to ___”: the second principal part", example: "cēnāre", meaning: "to dine", endings: "" },
          { sign: "indecl.", tense: "a word that never changes its ending", example: "nihil", meaning: "nothing", endings: "" }
        ]
      },
      questions: [
        { id: "c6-fwords-1", type: "choice", shuffle: true,
          prompt: "Which is “sailor”, with its gender, as a vocabulary quiz wants it?",
          options: forms(["nauta, nautae, m.", "nauta, nautae, f.", "poēta, poētae, m.", "nauta, nautārum, m."]), answer: "nauta, nautae, m.",
          whyNot: {
            "nauta, nautae, f.": "Most nouns in -a are feminine, but in Rome sailors were men: <i>nauta</i> is masculine.",
            "poēta, poētae, m.": "<i>Poēta, poētae, m.</i> is “poet”, the other man’s word in -a of chapter 2.",
            "nauta, nautārum, m.": "<i>Nautārum</i> is the genitive plural, “of the sailors”. The second part of an entry is the genitive singular: <i>nautae</i>."
          },
          clues: [
            { say: "In Rome, sailors were men. Which gender is that?", eliminates: "nauta, nautae, f." },
            { say: "The second part of an entry is the genitive <b>singular</b>: “of the sailor”.", eliminates: "nauta, nautārum, m." }
          ],
          why: "<b>nauta, nautae, m.</b>: “sailor”. Like <i>poēta</i> and <i>agricola</i>, it ends in -a and is masculine." },
        { id: "c6-fwords-2", type: "choice", shuffle: true,
          prompt: "What does <i>vitium</i> mean?",
          options: says([["vice", "fault, crime, vice"], ["life", "life"], ["word", "word"], ["danger", "danger, risk"]]), answer: "vice",
          whyNot: {
            life: "“Life” is <i>vīta, vītae, f.</i>, with a long ī. <i>Vitium</i> is another word.",
            word: "“Word” is <i>verbum, verbī, n.</i>, from chapter 5.",
            danger: "“Danger, risk” is <i>perīculum, perīculī, n.</i>, from chapter 4."
          },
          clues: [
            { say: "<i>Vīta</i>, “life”, has a long ī and ends in -a. <i>Vitium</i> ends in -ium.", eliminates: "life" },
            { say: "Think of the English word “vice”.", eliminates: "word" }
          ],
          why: "<b>vitium, vitiī, n.</b>: “fault, crime, vice”. It is chapter 6’s word, a neuter like <i>officium</i>." },
        { id: "c6-fwords-3", type: "choice", shuffle: true,
          prompt: "Which is “I remain, I stay”?",
          options: forms(["remaneō", "remanēre", "remanet", "remanēbō"]), answer: "remaneō",
          whyNot: {
            "remanēre": "<i>Remanēre</i> is the second principal part, “to remain”. “I ___” is the first part.",
            "remanet": "<i>Remanet</i> is “he / she / it remains”.",
            "remanēbō": "<i>Remanēbō</i> has <b>-bō</b>: the future, “I will remain”."
          },
          clues: [
            { say: "“To ___” is the second principal part, the one in <b>-re</b>. “I ___” is the first.", eliminates: "remanēre" },
            { say: "“I” ends in <b>-ō</b>, but without the future’s <b>-b-</b>.", eliminates: "remanēbō" }
          ],
          why: "<b>remaneō</b>, the first principal part: “I remain, I stay”. Your sheet gives <i>maneō</i> too, which means the same." },
        { id: "c6-fwords-4", type: "choice", shuffle: true,
          prompt: "Which is “to overcome”?",
          options: forms(["superāre", "superō", "superat", "superābat"]), answer: "superāre",
          whyNot: {
            "superō": "<i>Superō</i> is the first principal part: “I overcome”. “To ___” is the second.",
            "superat": "<i>Superat</i> is “he / she / it overcomes”.",
            "superābat": "<i>Superābat</i> has <b>-bā-</b>: “he / she / it was overcoming”, the imperfect."
          },
          clues: [
            { say: "“To ___” is the second principal part: it ends in <b>-re</b>.", eliminates: "superō" },
            { say: "“To ___” names no person, so it has no <b>-t</b>.", eliminates: "superat" }
          ],
          why: "<b>superāre</b>, the second principal part: “to be above, to surpass, to overcome, to conquer”. <i>Superō</i> is “I overcome”." },
        { id: "c6-fwords-5", type: "choice", shuffle: true,
          prompt: "Which is the full entry of <i>perīculum</i>, “danger”?",
          options: forms(["perīculum, perīculī, n.", "perīculum, perīculī, m.", "perīculum, perīcula, n.", "perīculus, perīculī, m."]), answer: "perīculum, perīculī, n.",
          whyNot: {
            "perīculum, perīculī, m.": "A noun of the second declension in <b>-um</b> is neuter, like <i>bellum</i>.",
            "perīculum, perīcula, n.": "<i>Perīcula</i> is the plural, “dangers”. The second part of an entry is the genitive singular: <i>perīculī</i>.",
            "perīculus, perīculī, m.": "There is no <i>perīculus</i>: the word ends in <b>-um</b>."
          },
          clues: [
            { say: "Nouns of the second declension in <b>-um</b> are neuter.", eliminates: "perīculum, perīculī, m." },
            { say: "The second part of an entry is the genitive <b>singular</b>: “of the danger”.", eliminates: "perīculum, perīcula, n." }
          ],
          why: "<b>perīculum, perīculī, n.</b>: “danger, risk”. The nominative, the genitive and the gender: neuter, like <i>bellum</i> and <i>dōnum</i>." },
        { id: "c6-fwords-6", type: "choice", shuffle: true,
          prompt: "Which are the four principal parts of <i>videō</i>, “see”?",
          options: forms(["videō, vidēre, vīdī, vīsum", "videō, vidēre, vidēvī, vidētum", "videō, vidēs, videt, vidēmus", "vidēre, videō, vīdī, vīsum"]), answer: "videō, vidēre, vīdī, vīsum",
          whyNot: {
            "videō, vidēre, vidēvī, vidētum": "<i>Videō</i> does not go like <i>laudō</i>’s <i>-āvī, -ātum</i>: its last two parts, <i>vīdī, vīsum</i>, are learned by heart.",
            "videō, vidēs, videt, vidēmus": "Those are “I see, you (sg.) see, he / she / it sees, we see”: the present, not the principal parts.",
            "vidēre, videō, vīdī, vīsum": "The parts are out of order. First comes “I see”, <i>videō</i>, then “to see”, <i>vidēre</i>."
          },
          clues: [
            { say: "An entry starts with “I ___”, not with “to ___”.", eliminates: "vidēre, videō, vīdī, vīsum" },
            { say: "Principal parts are not the persons of one tense: <i>vidēs</i> is “you (sg.) see”.", eliminates: "videō, vidēs, videt, vidēmus" }
          ],
          why: "<b>videō, vidēre, vīdī, vīsum</b>: the four parts, as on your chapter 1 sheet. “I see” first, then “to see”; <i>vīdī</i> and <i>vīsum</i> are learned by heart." },
        { id: "c6-fwords-7", type: "choice", shuffle: true,
          prompt: "Which word means “enough, sufficient”?",
          options: forms(["satis", "sānus, sāna, sānum", "salvus, salva, salvum", "saepe"]), answer: "satis",
          whyNot: {
            "sānus, sāna, sānum": "<i>Sānus, sāna, sānum</i> means “sound, healthy, sane”: chapter 5.",
            "salvus, salva, salvum": "<i>Salvus, salva, salvum</i> means “safe, sound”: chapter 6.",
            "saepe": "<i>Saepe</i> means “often”: chapter 1."
          },
          clues: [
            { say: "<i>Saepe</i> is chapter 1’s “often”.", eliminates: "saepe" },
            { say: "The word you want never changes its ending: it has no <i>-us, -a, -um</i>.", eliminates: "sānus, sāna, sānum" }
          ],
          why: "<b>satis</b>: “enough, sufficient”. It is indeclinable: it never changes its ending. Mark it so on a quiz." },
        { id: "c6-fwords-8", type: "choice", shuffle: true,
          prompt: "Which word means “free”?",
          options: forms(["līber, lībera, līberum", "liber, librī, m.", "salvus, salva, salvum", "plēnus, plēna, plēnum"]), answer: "līber, lībera, līberum",
          whyNot: {
            "liber, librī, m.": "<i>Liber, librī, m.</i>, with a short i, is the noun “book”: chapter 6.",
            "salvus, salva, salvum": "<i>Salvus</i> means “safe, sound”.",
            "plēnus, plēna, plēnum": "<i>Plēnus</i> means “full, abundant, generous”."
          },
          clues: [
            { say: "A long ī is the describing word, “free”. A short i is a noun.", eliminates: "liber, librī, m." },
            { say: "<i>Plēnus</i> is “full”.", eliminates: "plēnus, plēna, plēnum" }
          ],
          why: "<b>līber, lībera, līberum</b>: “free”, a describing word that keeps its e. <i>Liber, librī</i>, with a short i, is a book." },
        { id: "c6-fwords-9", type: "choice", shuffle: true,
          prompt: "Which word means “there”?",
          options: forms(["ibi", "ubi", "tum", "nunc"]), answer: "ibi",
          whyNot: {
            "ubi": "<i>Ubi</i> means “where, when”, or “where?” in a question.",
            "tum": "<i>Tum</i> means “then, at that time”.",
            "nunc": "<i>Nunc</i> means “now, at present”."
          },
          clues: [
            { say: "<i>Ubi</i> asks “where?”. The answer is “there”.", eliminates: "ubi" },
            { say: "<i>Tum</i> and <i>nunc</i> tell a time, not a place.", eliminates: "nunc" }
          ],
          why: "<b>ibi</b>: “there”. Its look-alike <i>ubi</i> means “where, when”." },
        { id: "c6-fwords-10", type: "choice", shuffle: true,
          prompt: "<i>Dē culpā tuā saepe cōgitābam.</i> What does <i>dē</i> mean here?",
          options: says([["about", "about, concerning"], ["outof", "from out of"], ["without", "without"], ["because", "on account of"]]), answer: "about",
          whyNot: {
            outof: "“From out of” is another little word, of a later chapter. With a verb of thinking, <i>dē</i> means “about”.",
            without: "“Without” is <i>sine</i>, from chapter 2.",
            because: "“On account of” is <i>propter</i>, which takes the accusative."
          },
          clues: [
            { say: "“Without” is <i>sine</i>.", eliminates: "without" },
            { say: "You think <b>about</b> something, not out of it.", eliminates: "outof" }
          ],
          why: "<b>dē</b> with the ablative: “down from, from; concerning, about”. With <i>cōgitō</i> it means “about”: “I often used to think <b>about</b> your fault.”" },
        { id: "c6-fwords-11", type: "choice", shuffle: true,
          prompt: "What does <i>paucī</i> mean?",
          options: says([["few", "few, a few"], ["little", "little, small"], ["many", "many, much"], ["foolish", "foolish"]]), answer: "few",
          whyNot: {
            little: "“Small, little” is <i>parvus, parva, parvum</i>. It says how big, not how many.",
            many: "“Many, much” is <i>multus</i>, the opposite of <i>paucī</i>.",
            foolish: "“Foolish” is <i>stultus</i>."
          },
          clues: [
            { say: "<i>Paucī</i> is usually plural: it counts people or things.", eliminates: "little" },
            { say: "<i>Multī</i> is “many”. <i>Paucī</i> is its opposite.", eliminates: "many" }
          ],
          why: "<b>paucī, paucae, pauca</b>: “few, a few”, usually plural. <i>Paucī amīcī</i>: few friends. “Small” is <i>parvus</i>." },
        { id: "c6-fwords-12", type: "choice", shuffle: true,
          prompt: "What does <i>fīliī fīliaeque</i> mean?",
          options: says([["and", "sons and daughters"], ["or", "sons or daughters"], ["without", "sons without daughters"], ["of", "the daughters’ sons"]]), answer: "and",
          whyNot: {
            or: "<i>-que</i> means “and”, not “or”.",
            without: "“Without” is <i>sine</i>. <i>-que</i> is no “without”: it means “and”.",
            of: "“Of the daughters” would be <i>fīliārum</i>, with <b>-ārum</b>."
          },
          clues: [
            { say: "<i>-que</i> is chapter 6’s little “and”.", eliminates: "or" },
            { say: "<i>Fīliae</i> has no <b>-ārum</b>: it is not “of the daughters”.", eliminates: "of" }
          ],
          why: "<b>-que</b> means “and”. It goes on the end of the second word: <i>fīliī fīliaeque</i> is <i>fīliī et fīliae</i>, “sons and daughters”." },
        { id: "c6-fwords-13", type: "choice", shuffle: true,
          prompt: "Which is “to the goddesses”?",
          options: forms(["deābus", "dīs", "deae", "deārum"]), answer: "deābus",
          whyNot: {
            "dīs": "<i>Dīs</i> is “to the gods”, from <i>deus</i>.",
            "deae": "<i>Deae</i> is “to the goddess”, one goddess, or “the goddesses” as the subject.",
            "deārum": "<i>Deārum</i> is “of the goddesses”."
          },
          clues: [
            { say: "<i>Dīs</i> comes from <i>deus</i>, the god.", eliminates: "dīs" },
            { say: "“Of the goddesses” ends in <b>-ārum</b>.", eliminates: "deārum" }
          ],
          why: "<b>deābus</b>: the dative (and ablative) plural of <i>dea</i>, as your sheet says. The special <b>-ābus</b> keeps the goddesses apart from the gods, <i>dīs</i>." },
        { id: "c6-fwords-14", type: "choice", shuffle: true,
          prompt: "Which is the entry of “ambush, plot, treachery”?",
          options: forms(["īnsidiae, īnsidiārum, f. pl.", "īnsidia, īnsidiae, f.", "īnsidiae, īnsidiārum, m. pl.", "tyrannus, tyrannī, m."]), answer: "īnsidiae, īnsidiārum, f. pl.",
          whyNot: {
            "īnsidia, īnsidiae, f.": "The word has no singular: it is always plural, <i>īnsidiae</i>.",
            "īnsidiae, īnsidiārum, m. pl.": "Like <i>puellae, puellārum</i>, it is a feminine of the first declension.",
            "tyrannus, tyrannī, m.": "<i>Tyrannus, tyrannī, m.</i> is “absolute ruler, tyrant”."
          },
          clues: [
            { say: "This noun is always plural.", eliminates: "īnsidia, īnsidiae, f." },
            { say: "It goes like <i>puellae, puellārum</i>: the first declension.", eliminates: "īnsidiae, īnsidiārum, m. pl." }
          ],
          why: "<b>īnsidiae, īnsidiārum, f. pl.</b>: “ambush, plot, treachery”. It is plural in form, even for one ambush." },
        { id: "c6-fwords-15", type: "choice", shuffle: true,
          prompt: "What does <i>quārē</i> mean?",
          options: says([["why", "therefore, wherefore, why"], ["where", "where?"], ["when", "when"], ["now", "now, at present"]]), answer: "why",
          whyNot: {
            where: "“Where?” is <i>ubi</i>.",
            when: "“When” is <i>quandō</i>, from chapter 5 (or <i>ubi</i>).",
            now: "“Now” is <i>nunc</i>."
          },
          clues: [
            { say: "<i>Ubi</i> is “where?”.", eliminates: "where" },
            { say: "<i>Nunc</i> is “now”.", eliminates: "now" }
          ],
          why: "<b>quārē</b>: “because of which thing”, so “therefore, wherefore, why”." },
        { id: "c6-fwords-16", type: "choice", shuffle: true,
          prompt: "Which is the full entry of “beautiful, handsome”?",
          options: forms(["pulcher, pulchra, pulchrum", "pulcher, pulchera, pulcherum", "pulchrus, pulchra, pulchrum", "līber, lībera, līberum"]), answer: "pulcher, pulchra, pulchrum",
          whyNot: {
            "pulcher, pulchera, pulcherum": "<i>Pulcher</i> drops its e: <i>pulchra, pulchrum</i>. <i>Līber</i> is the one that keeps it.",
            "pulchrus, pulchra, pulchrum": "There is no <i>pulchrus</i>: the masculine is <i>pulcher</i>, like <i>noster</i>.",
            "līber, lībera, līberum": "<i>Līber</i> means “free”."
          },
          clues: [
            { say: "<i>Līber</i> is “free”.", eliminates: "līber, lībera, līberum" },
            { say: "Like <i>noster, nostra, nostrum</i>, it drops its e.", eliminates: "pulcher, pulchera, pulcherum" }
          ],
          why: "<b>pulcher, pulchra, pulchrum</b>: “beautiful, handsome; fine”. Like <i>noster, nostra, nostrum</i>, it drops the e." }
      ]
    },

    /* ============================ FILE 8: THE MOCK PAPER ============================ */
    {
      id: "c6-fmock", n: 8, title: "Semester Final: Mock Paper",
      blurb: "A practice final on chapters 1 to 5 and chapter 6’s words, in five parts.",
      /* the points of each question in order: 1 in parts 1 to 4, 2 in part 5 */
      marks: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2],
      briefing: [
        { mood: "wave",
          say: "Your semester final is coming: chapters 1 to 5, and the words of chapter 6. Here is a practice paper, like your class’s." },
        { mood: "point", show: "recap",
          say: "Five parts: sounds, words, charts and endings, the new tenses, and sentences both ways." },
        { mood: "think",
          say: "Parts 1 to 4 earn 1 point a question, and Part 5 earns 2. A question earns its points when your first answer is right: 25 points in all." },
        { mood: "proud", say: "Read each question whole before you answer. Good luck, detective!" }
      ],
      recap: {
        kind: "signs", heading: "Five parts, like a real final",
        items: [
          { sign: "ae", tense: "Part 1: sounds", example: "saepe", meaning: "often", endings: "" },
          { sign: "m.", tense: "Part 2: words and genders", example: "vir, virī, m.", meaning: "man", endings: "" },
          { sign: "-tis", tense: "Part 3: charts and endings", example: "laudātis", meaning: "you (pl.) praise", endings: "" },
          { sign: "-bi-", tense: "Part 4: the future and the imperfect", example: "vocābit", meaning: "he / she / it will call", endings: "" },
          { sign: "⇄", tense: "Part 5: sentences both ways", example: "Puella rosās amat", meaning: "The girl loves roses", endings: "" }
        ]
      },
      questions: [
        /* part 1: sounds (three questions, 1 point each) */
        { id: "c6-fmock-1", type: "choice", shuffle: true,
          prompt: "How does the s of <i>rosa</i>, “rose”, sound?",
          options: says([["sing", "like the s of “sing”"], ["rise", "like the s of “rise”: a z"], ["sure", "like the s of “sure”: sh"], ["vision", "like the s of “vision”: zh"]]), answer: "sing",
          whyNot: {
            rise: "English often says s as a z between two vowels, as in “rose”. Latin never does: <i>rosa</i> has the s of “sing”.",
            sure: "Latin s is never sh.",
            vision: "Latin s is never zh."
          },
          clues: [
            { say: "Latin s is never sh.", eliminates: "sure" },
            { say: "Between two vowels English often says z. Latin does not.", eliminates: "rise" }
          ],
          why: "Latin <b>s</b> always sounds as in “sing”: <i>ro-sa</i>, never “ro-za”." },
        { id: "c6-fmock-2", type: "choice", shuffle: true,
          prompt: "The <b>ae</b> of <i>caelum</i>, “sky”, sounds like the vowel of which word?",
          options: says([["aisle", "aisle"], ["say", "say"], ["see", "see"], ["cat", "cat"]]), answer: "aisle",
          whyNot: {
            say: "The sound of “say” is Latin’s long ē, as in <i>vērus</i>.",
            see: "The sound of “see” is Latin’s long ī, as in <i>vīta</i>.",
            cat: "<b>ae</b> is not a plain a. It is a diphthong: two vowels said together as one sound."
          },
          clues: [
            { say: "<b>ae</b> is a diphthong: two vowels said together as one sound.", eliminates: "cat" },
            { say: "The sound of “see” is Latin’s long ī.", eliminates: "see" }
          ],
          why: "<b>ae</b> is a diphthong, said like the ai of “aisle”: <i>cae-lum</i>, “kai-lum”." },
        { id: "c6-fmock-3", type: "choice", shuffle: false,
          prompt: "How many syllables does <i>glōria</i>, “glory”, have?",
          options: says([["1", "one"], ["2", "two"], ["3", "three"], ["4", "four"]]), answer: "3",
          whyNot: {
            "1": "A word has as many syllables as it has vowels and diphthongs, and <i>glōria</i> has more than one vowel.",
            "2": "<b>ia</b> is not a diphthong: i and a are two vowels, so they make two syllables.",
            "4": "<i>Glōria</i> has three vowels, ō, i and a: three syllables. The consonants add none."
          },
          clues: [
            { say: "Count the vowels and the diphthongs: one syllable each.", eliminates: "1" },
            { say: "Latin’s diphthongs are ae, au, ei, eu, oe and ui. Is <b>ia</b> one of them?", eliminates: "2" }
          ],
          why: "Three: <i>glō-ri-a</i>. A word has as many syllables as vowels and diphthongs, and <b>ia</b> is two vowels, not a diphthong." },

        /* part 2: words (four questions, 1 point each) */
        { id: "c6-fmock-4", type: "choice", shuffle: true,
          prompt: "Which is “a fool”, with its gender?",
          options: forms(["stultus, stultī, m.", "stultus, stulta, stultum", "stultus, stultī, n.", "vir, virī, m."]), answer: "stultus, stultī, m.",
          whyNot: {
            "stultus, stulta, stultum": "That is the describing word “foolish”, with its three genders. “A fool”, the noun, is <i>stultus, stultī, m.</i>",
            "stultus, stultī, n.": "A noun of the second declension in <b>-us</b> is masculine, not neuter.",
            "vir, virī, m.": "<i>Vir, virī, m.</i> is “man”."
          },
          clues: [
            { say: "A noun’s entry has two parts and a gender. A describing word’s has three endings.", eliminates: "stultus, stulta, stultum" },
            { say: "Nouns of the second declension in <b>-us</b> are masculine.", eliminates: "stultus, stultī, n." }
          ],
          why: "<b>stultus, stultī, m.</b>: “a fool”. Chapter 4 has it twice: this noun, and the describing word <i>stultus, stulta, stultum</i>, “foolish”." },
        { id: "c6-fmock-5", type: "choice", shuffle: true,
          prompt: "Which is “to blame”?",
          options: forms(["culpāre", "culpō", "culpa", "culpat"]), answer: "culpāre",
          whyNot: {
            "culpō": "<i>Culpō</i> is “I blame”, the first principal part.",
            "culpa": "<i>Culpa, culpae, f.</i> is the noun “fault, blame”.",
            "culpat": "<i>Culpat</i> is “he / she / it blames”."
          },
          clues: [
            { say: "“To ___” ends in <b>-re</b>.", eliminates: "culpō" },
            { say: "A noun in -a is no verb.", eliminates: "culpa" }
          ],
          why: "<b>culpāre</b>: “to blame, to censure”, the second principal part. <i>Culpō</i> is “I blame”, and <i>culpa</i> is the noun “fault, blame”." },
        { id: "c6-fmock-6", type: "choice", shuffle: true,
          prompt: "What does <i>igitur</i> mean?",
          options: says([["therefore", "therefore, consequently"], ["ifever", "if ever"], ["then", "then, at that time"], ["today", "today"]]), answer: "therefore",
          whyNot: {
            ifever: "“If ever” is <i>sī quandō</i>.",
            then: "“Then, at that time” is <i>tum</i>.",
            today: "“Today” is <i>hodiē</i>."
          },
          clues: [
            { say: "<i>Tum</i> is “then”.", eliminates: "then" },
            { say: "<i>Hodiē</i> is “today”.", eliminates: "today" }
          ],
          why: "<b>igitur</b>: “therefore, consequently”, a word of chapter 5. It usually stands second in its sentence." },
        { id: "c6-fmock-7", type: "choice", shuffle: true,
          prompt: "What does <i>tolerō, tolerāre</i> mean?",
          options: says([["bear", "to bear, to endure"], ["able", "to be able"], ["remain", "to remain"], ["overcome", "to overcome"]]), answer: "bear",
          whyNot: {
            able: "“To be able” is <i>possum, posse</i>.",
            remain: "“To remain” is <i>remaneō, remanēre</i> (or <i>maneō, manēre</i>).",
            overcome: "“To overcome” is <i>superō, superāre</i>."
          },
          clues: [
            { say: "“To be able” is <i>possum, posse</i>.", eliminates: "able" },
            { say: "“To remain” is <i>maneō</i> or <i>remaneō</i>.", eliminates: "remain" }
          ],
          why: "<b>tolerō, tolerāre</b>: “to bear, to endure”, chapter 6. It goes like <i>laudō</i>." },

        /* part 3: charts and endings (six questions, 1 point each; the two charts are the verb drill's) */
        {
          id: "c6-fmock-8",
          type: "choice",
          shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>errō, errāre</i>, “wander”?",
          chart: {
            title: "The <b>present</b> of <i>errō</i>",
            caption: "The present of errō",
            tense: "pres",
            verb: "ch01-erro",
            rows: [
              {
                p: "1s",
                who: "I",
                label: "1st person singular",
                form: "errō"
              },
              {
                p: "2s",
                who: "you (sg.)",
                label: "2nd person singular",
                form: "errās"
              },
              {
                p: "3s",
                who: "he / she / it",
                label: "3rd person singular",
                form: "errat"
              },
              {
                p: "1p",
                who: "we",
                label: "1st person plural",
                form: "errāmus"
              },
              {
                p: "2p",
                who: "you (pl.)",
                label: "2nd person plural",
                form: "errātis",
                gap: true
              },
              {
                p: "3p",
                who: "they",
                label: "3rd person plural",
                form: "errant"
              }
            ]
          },
          options: [
            {
              k: "pres.2p",
              label: "errātis",
              latin: true
            },
            {
              k: "imp.pl",
              label: "errāte",
              latin: true
            },
            {
              k: "imp.sg",
              label: "errā",
              latin: true
            },
            {
              k: "inf.pres",
              label: "errāre",
              latin: true
            }
          ],
          answer: "pres.2p",
          why: "<i>errātis</i> is the <b>2nd person plural of the present</b>: the stem <i>errā-</i> plus the ending <b>-tis</b>. It means “you (pl.) wander, are wandering, do wander”.",
          whyNot: {
            "imp.pl": "<i>errāte</i> is the imperative plural, an order to more than one person: “wander!”",
            "imp.sg": "<i>errā</i> is the imperative singular, an order to one person: “wander!”",
            "inf.pres": "<i>errāre</i> is the infinitive: “to wander”."
          },
          clues: [
            {
              say: "The empty row is the 2nd person plural, “you (pl.)”: its ending is <b>-tis</b>. That rules out <i>errāte</i>.",
              eliminates: "imp.pl"
            },
            {
              say: "“You (pl.)” means more than one person: the form is plural. That rules out <i>errā</i>.",
              eliminates: "imp.sg"
            }
          ]
        },
        {
          id: "c6-fmock-9",
          type: "choice",
          shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>sum, esse</i>, “be”?",
          chart: {
            title: "The <b>present</b> of <i>sum</i>",
            caption: "The present of sum",
            tense: "pres",
            verb: "ch04-sum",
            rows: [
              {
                p: "1s",
                who: "I",
                label: "1st person singular",
                form: "sum"
              },
              {
                p: "2s",
                who: "you (sg.)",
                label: "2nd person singular",
                form: "es"
              },
              {
                p: "3s",
                who: "he / she / it",
                label: "3rd person singular",
                form: "est"
              },
              {
                p: "1p",
                who: "we",
                label: "1st person plural",
                form: "sumus"
              },
              {
                p: "2p",
                who: "you (pl.)",
                label: "2nd person plural",
                form: "estis"
              },
              {
                p: "3p",
                who: "they",
                label: "3rd person plural",
                form: "sunt",
                gap: true
              }
            ]
          },
          options: [
            {
              k: "pres.3p",
              label: "sunt",
              latin: true
            },
            {
              k: "inf.pres",
              label: "esse",
              latin: true
            },
            {
              k: "pres.3s",
              label: "est",
              latin: true
            },
            {
              k: "pres.2p",
              label: "estis",
              latin: true
            }
          ],
          answer: "pres.3p",
          why: "<i>sunt</i> is the <b>3rd person plural of the present</b> of <i>sum</i>, which is irregular: learn its forms as words. It means “they are”.",
          whyNot: {
            "inf.pres": "<i>esse</i> is the infinitive: “to be”.",
            "pres.3s": "<i>est</i> is the 3rd person singular of the present: “he / she / it is”.",
            "pres.2p": "<i>estis</i> is the 2nd person plural of the present: “you (pl.) are”."
          },
          clues: [
            {
              say: "The empty row is the 3rd person plural, “they”: its ending is <b>-nt</b>. That rules out <i>esse</i>.",
              eliminates: "inf.pres"
            },
            {
              say: "“They” means more than one person: the form is plural. That rules out <i>est</i>.",
              eliminates: "pres.3s"
            }
          ]
        },
        { id: "c6-fmock-10", type: "choice", shuffle: true,
          prompt: "Which is “to the greedy sailor”?",
          options: forms(["nautae avārō", "nautae avārae", "nautō avārō", "nautīs avārīs"]), answer: "nautae avārō",
          whyNot: {
            "nautae avārae": "<i>Nauta</i> ends in -a, but a sailor is a man: its describing word takes the masculine, <i>avārō</i>. Partners agree, but they do not copy.",
            "nautō avārō": "<i>Nauta</i> is a noun of the first declension: its dative singular is <i>nautae</i>.",
            "nautīs avārīs": "<i>Nautīs avārīs</i> is “to the greedy sailors”: more than one."
          },
          clues: [
            { say: "One sailor: not the plural <b>-īs</b>.", eliminates: "nautīs avārīs" },
            { say: "<i>Nauta</i> keeps the endings of its own declension, the first.", eliminates: "nautō avārō" }
          ],
          why: "<b>nautae avārō</b>: dative singular. <i>Nauta</i> takes the first declension’s <b>-ae</b>, and <i>avārus</i> its masculine <b>-ō</b>: the sailor is a man." },
        { id: "c6-fmock-11", type: "choice", shuffle: true,
          prompt: "You call to your son: “My son!” Which is it in Latin?",
          options: forms(["mī fīlī", "meus fīlius", "mī fīlius", "mee fīlie"]), answer: "mī fīlī",
          whyNot: {
            "meus fīlius": "That is the nominative, “my son” as a subject. Calling to someone takes the vocative.",
            "mī fīlius": "<i>Mī</i> is right, but <i>fīlius</i> has a vocative of its own: <i>fīlī</i>.",
            "mee fīlie": "<i>Meus</i> and the nouns in <b>-ius</b> have special vocatives: <i>mī</i> and <i>fīlī</i>, not <b>-e</b>."
          },
          clues: [
            { say: "Calling to someone takes the vocative, not the nominative.", eliminates: "meus fīlius" },
            { say: "<i>Fīlius</i>, like the other nouns in <b>-ius</b>, has its vocative in <b>-ī</b>.", eliminates: "mī fīlius" }
          ],
          why: "<b>mī fīlī</b>: the vocative. <i>Meus</i> becomes <i>mī</i>, and <i>fīlius</i> becomes <i>fīlī</i>. Other nouns in -us end in -e: <i>amīce</i>." },
        { id: "c6-fmock-12", type: "choice", shuffle: true,
          prompt: "Which is “of the great dangers”?",
          options: forms(["perīculōrum magnōrum", "perīculārum magnārum", "perīculōrum magnum", "perīcula magna"]), answer: "perīculōrum magnōrum",
          whyNot: {
            "perīculārum magnārum": "<b>-ārum</b> belongs to the first declension. <i>Perīculum</i> is second declension: <b>-ōrum</b>.",
            "perīculōrum magnum": "<i>Magnum</i> does not match: the describing word is genitive plural too, <i>magnōrum</i>.",
            "perīcula magna": "<i>Perīcula magna</i> is “the great dangers” as a subject or an object, not “of”."
          },
          clues: [
            { say: "<i>Perīculum</i> is a neuter of the second declension.", eliminates: "perīculārum magnārum" },
            { say: "“Of” is the genitive.", eliminates: "perīcula magna" }
          ],
          why: "<b>perīculōrum magnōrum</b>: genitive plural, neuter. Both words take the second declension’s <b>-ōrum</b>." },
        { id: "c6-fmock-13", type: "choice", shuffle: true,
          prompt: "Which is “with great anger” (the ablative)?",
          options: forms(["magnā īrā", "magna īra", "magnae īrae", "magnam īram"]), answer: "magnā īrā",
          whyNot: {
            "magna īra": "With a short a it is the nominative (or the vocative). The ablative singular has a long ā: <i>magnā īrā</i>.",
            "magnae īrae": "<i>Magnae īrae</i> is “of great anger” or “to great anger”, or more than one anger.",
            "magnam īram": "<i>Magnam īram</i> is the accusative, an object."
          },
          clues: [
            { say: "The ablative singular of the first declension ends in a long <b>-ā</b>.", eliminates: "magnam īram" },
            { say: "The long mark matters: <i>īra</i> and <i>īrā</i> are different cases.", eliminates: "magna īra" }
          ],
          why: "<b>magnā īrā</b>: ablative singular, “by” or “with great anger”. Both words end in a long <b>-ā</b>: write the macrons." },

        /* part 4: the future and the imperfect (four questions, 1 point each; the verb drill's) */
        {
          id: "c6-fmock-14",
          type: "choice",
          shuffle: true,
          prompt: "What form of <i>servō, servāre</i> is <i>servābunt</i>?",
          options: [
            {
              k: "fut.3p",
              label: "3rd person plural, future",
              sub: "they will save",
              short: "3rd pl. future"
            },
            {
              k: "impf.3p",
              label: "3rd person plural, imperfect",
              sub: "they were saving",
              short: "3rd pl. imperfect"
            },
            {
              k: "pres.3p",
              label: "3rd person plural, present",
              sub: "they save",
              short: "3rd pl. present"
            },
            {
              k: "fut.3s",
              label: "3rd person singular, future",
              sub: "he / she / it will save",
              short: "3rd sg. future"
            }
          ],
          answer: "fut.3p",
          why: "<i>servābunt</i> is the <b>3rd person plural of the future</b>: the stem <i>servā-</i>, the sign <b>-bi-</b> and the ending <b>-nt</b>; before <b>-nt</b> the <i>i</i> of <b>-bi-</b> becomes <i>u</i>. It means “they will save”.",
          whyNot: {
            "impf.3p": "The 3rd person plural of the imperfect is <i>servābant</i>: “they were saving”.",
            "pres.3p": "The 3rd person plural of the present is <i>servant</i>: “they save”.",
            "fut.3s": "The 3rd person singular of the future is <i>servābit</i>: “he / she / it will save”."
          },
          clues: [
            {
              say: "The future has the sign <b>-bi-</b> between the stem and the ending. Before <b>-nt</b> its <i>i</i> becomes <i>u</i>: <b>-bunt</b>. That rules out <b>3rd person plural, imperfect</b>.",
              eliminates: "impf.3p"
            },
            {
              say: "The ending <b>-nt</b> is the 3rd person plural: “they”. That rules out <b>3rd person singular, future</b>.",
              eliminates: "fut.3s"
            }
          ]
        },
        {
          id: "c6-fmock-15",
          type: "choice",
          shuffle: true,
          prompt: "What form of <i>habeō, habēre</i> is <i>habēbātis</i>?",
          options: [
            {
              k: "impf.2p",
              label: "2nd person plural, imperfect",
              sub: "you (pl.) used to have",
              short: "2nd pl. imperfect"
            },
            {
              k: "fut.2p",
              label: "2nd person plural, future",
              sub: "you (pl.) will have",
              short: "2nd pl. future"
            },
            {
              k: "pres.2p",
              label: "2nd person plural, present",
              sub: "you (pl.) have",
              short: "2nd pl. present"
            },
            {
              k: "impf.2s",
              label: "2nd person singular, imperfect",
              sub: "you (sg.) used to have",
              short: "2nd sg. imperfect"
            }
          ],
          answer: "impf.2p",
          why: "<i>habēbātis</i> is the <b>2nd person plural of the imperfect</b>: the stem <i>habē-</i>, the sign <b>-bā-</b> and the ending <b>-tis</b>. It means “you (pl.) used to have”.",
          whyNot: {
            "fut.2p": "The 2nd person plural of the future is <i>habēbitis</i>: “you (pl.) will have”.",
            "pres.2p": "The 2nd person plural of the present is <i>habētis</i>: “you (pl.) have”.",
            "impf.2s": "The 2nd person singular of the imperfect is <i>habēbās</i>: “you (sg.) used to have”."
          },
          clues: [
            {
              say: "The imperfect has the sign <b>-bā-</b> between the stem and the ending. That rules out <b>2nd person plural, future</b>.",
              eliminates: "fut.2p"
            },
            {
              say: "The ending <b>-tis</b> is the 2nd person plural: “you (pl.)”. That rules out <b>2nd person singular, imperfect</b>.",
              eliminates: "impf.2s"
            }
          ]
        },
        {
          id: "c6-fmock-16",
          type: "choice",
          shuffle: true,
          prompt: "What form of <i>remaneō, remanēre</i> is <i>remanēbis</i>?",
          options: [
            {
              k: "fut.2s",
              label: "2nd person singular, future",
              sub: "you (sg.) will stay",
              short: "2nd sg. future"
            },
            {
              k: "impf.2s",
              label: "2nd person singular, imperfect",
              sub: "you (sg.) were staying",
              short: "2nd sg. imperfect"
            },
            {
              k: "pres.2s",
              label: "2nd person singular, present",
              sub: "you (sg.) stay",
              short: "2nd sg. present"
            },
            {
              k: "fut.2p",
              label: "2nd person plural, future",
              sub: "you (pl.) will stay",
              short: "2nd pl. future"
            }
          ],
          answer: "fut.2s",
          why: "<i>remanēbis</i> is the <b>2nd person singular of the future</b>: the stem <i>remanē-</i>, the sign <b>-bi-</b> and the ending <b>-s</b>. It means “you (sg.) will stay”.",
          whyNot: {
            "impf.2s": "The 2nd person singular of the imperfect is <i>remanēbās</i>: “you (sg.) were staying”.",
            "pres.2s": "The 2nd person singular of the present is <i>remanēs</i>: “you (sg.) stay”.",
            "fut.2p": "The 2nd person plural of the future is <i>remanēbitis</i>: “you (pl.) will stay”."
          },
          clues: [
            {
              say: "The future has the sign <b>-bi-</b> between the stem and the ending. That rules out <b>2nd person singular, imperfect</b>.",
              eliminates: "impf.2s"
            },
            {
              say: "The ending <b>-s</b> is the 2nd person singular: “you (sg.)”. That rules out <b>2nd person plural, future</b>.",
              eliminates: "fut.2p"
            }
          ]
        },
        {
          id: "c6-fmock-17",
          type: "choice",
          shuffle: true,
          prompt: "Which form of <i>terreō, terrēre</i> means “we were frightening”?",
          options: [
            {
              k: "impf.1p",
              label: "terrēbāmus",
              latin: true
            },
            {
              k: "fut.1p",
              label: "terrēbimus",
              latin: true
            },
            {
              k: "pres.1p",
              label: "terrēmus",
              latin: true
            },
            {
              k: "impf.1s",
              label: "terrēbam",
              latin: true
            }
          ],
          answer: "impf.1p",
          why: "<i>terrēbāmus</i> is the <b>1st person plural of the imperfect</b>: the stem <i>terrē-</i>, the sign <b>-bā-</b> and the ending <b>-mus</b>. It means “we were frightening, used to frighten”.",
          whyNot: {
            "fut.1p": "<i>terrēbimus</i> is the 1st person plural of the future: “we will frighten”.",
            "pres.1p": "<i>terrēmus</i> is the 1st person plural of the present: “we frighten”.",
            "impf.1s": "<i>terrēbam</i> is the 1st person singular of the imperfect: “I was frightening”."
          },
          clues: [
            {
              say: "“We were frightening” is the imperfect. The imperfect has the sign <b>-bā-</b> between the stem and the ending. That rules out <i>terrēbimus</i>.",
              eliminates: "fut.1p"
            },
            {
              say: "The ending <b>-mus</b> is the 1st person plural: “we”. That rules out <i>terrēbam</i>.",
              eliminates: "impf.1s"
            }
          ]
        },

        /* part 5: sentences both ways (four questions, 2 points each) */
        toEn("c6-fmock-18", [
          w("Magister", "nom", "magister", "teacher", "the teacher", "nom. sg."),
          w("bonus", "nom", "bonus", "good, kind", "good", "nom. sg.", { of: 0 }),
          w("puerīs", "dat", "puer", "boy", "to the boys", "dat. pl."),
          w("dōna", "acc", "dōnum", "gift", "gifts", "acc. pl."),
          w("dabit", "verb", "dō", "give", "will give", "3rd sg. fut.", { after: "." })],
          [["the good teacher", [0, 1]], ["will give", 4], ["gifts", 3], ["to the boys", 2]],
          "The good teacher will give gifts to the boys.",
          [["the good teachers", [0, 1], "number", "<i>Magister bonus</i> is one teacher, and <i>dabit</i> ends in <b>-t</b>: one will give."],
           ["was giving", 4, "tense", "<i>Dabit</i> has <b>-bi-</b>: the future, “will give”. “Was giving” would be <i>dabat</i>."],
           ["the gift", 3, "neuter", "<i>Dōna</i> ends in <b>-a</b>: a neuter plural, “gifts”. One gift would be <i>dōnum</i>."],
           ["of the boys", 2, "to-whom", "“Of the boys” would be <i>puerōrum</i>. <i>Puerīs</i> is “to the boys”: they get the gifts."]],
          ["who-whom", "<i>Magister</i> does the giving, so he comes first in English. Then what he gives, <i>dōna</i>, and to whom, <i>puerīs</i>."],
          [{ say: "Look at the verb: <b>-bi-</b> or <b>-bā-</b>? Was it, or will it be?", eliminates: "tense" },
           { say: "<i>Puerīs</i> ends in <b>-īs</b>: “of” or “to”?", eliminates: "to-whom" }],
          "<i>Dabit</i>: <b>-bi-</b> is “will”, and <b>-t</b> is one, <i>Magister</i>. <i>Puerīs</i> is “to the boys”, and <i>dōna</i>, a neuter plural, is “gifts”."),

        toEn("c6-fmock-19", [
          w("Agricola", "nom", "agricola", "farmer", "the farmer", "nom. sg."),
          w("avārus", "nom", "avārus", "greedy", "greedy", "nom. sg.", { of: 0 }),
          w("pecūniam", "acc", "pecūnia", "money", "money", "acc. sg."),
          w("semper", null, "semper", "always", "always", "adverb"),
          w("laudābat", "verb", "laudō", "praise", "used to praise", "3rd sg. impf.", { after: "." })],
          [["the greedy farmer", [0, 1]], ["always", 3], ["used to praise", 4], ["money", 2]],
          "The greedy farmer always used to praise money.",
          [["the greedy farmers", [0, 1], "number", "<i>Agricola avārus</i> is one farmer, and <i>laudābat</i> ends in <b>-t</b>: one."],
           ["will praise", 4, "tense", "<i>Laudābat</i> has <b>-bā-</b>: the past, “used to praise”. “Will praise” would be <i>laudābit</i>."],
           ["greedy money", [1, 2], "describes", "<i>Avārus</i> ends in <b>-us</b>, like <i>Agricola</i>’s describing word: the farmer is greedy, not the money. Greedy money would be <i>pecūniam avāram</i>."]],
          ["who-whom", "<i>Agricola</i> does the praising, so he comes first. <i>Pecūniam</i>, with <b>-am</b>, is what gets praised."],
          [{ say: "Look at the verb: <b>-bā-</b> or <b>-bi-</b>? Was it, or will it be?", eliminates: "tense" },
           { say: "Look at the verb’s ending: <b>-t</b> or <b>-nt</b>? One farmer or more?", eliminates: "number" }],
          "<i>Laudābat</i>: <b>-bā-</b> is “used to”, and <b>-t</b> is one, the farmer. <i>Agricola</i> ends in -a but is masculine, so its describing word is <i>avārus</i>."),

        toLa("c6-fmock-20", "Few friends will remain.", [
          w("Paucī", "nom", "paucī", "few", "few", "nom. pl.", { of: 1 }),
          w("amīcī", "nom", "amīcus", "friend", "friends", "nom. pl."),
          w("remanēbunt", "verb", "remaneō", "remain, stay", "will remain", "3rd pl. fut.", { after: "." })],
          [["parvī", 0, "nom. pl.", "meaning", "<i>Parvī</i> is “small”: it says how big. “Few” counts how many: <i>paucī</i>."],
           ["remanēbit", 2, "3rd sg. fut.", "number", "Friends are more than one: the verb takes <b>-nt</b>, <i>remanēbunt</i>."],
           ["remanēbant", 2, "3rd pl. impf.", "tense", "<i>Remanēbant</i> has <b>-bā-</b>: “were remaining”. “Will remain” takes <b>-bu-</b>: <i>remanēbunt</i>."],
           ["amīcōs", 1, "acc. pl.", "who-whom", "The friends do the remaining, so they are the subject: <i>amīcī</i>. <i>Amīcōs</i> is an object."]],
          ["describes", "<i>Paucī</i> belongs to <i>amīcī</i>: keep the two side by side."],
          "Romans usually put <i>paucī</i> before its noun, and the verb last.",
          [{ say: "Friends are more than one. Which ending does the verb take?", eliminates: "number" },
           { say: "“Few” counts how many. Which word counts?", eliminates: "meaning" }],
          "“Few friends” are the subject: <i>Paucī amīcī</i>, nominative plural. “Will remain”: <b>-bu-</b> and <b>-nt</b>, <i>remanēbunt</i>."),

        toLa("c6-fmock-21", "My daughter does not praise greedy men.", [
          w("Fīlia", "nom", "fīlia", "daughter", "daughter", "nom. sg."),
          w("mea", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
          w("virōs", "acc", "vir", "man", "men", "acc. pl."),
          w("avārōs", "acc", "avārus", "greedy", "greedy", "acc. pl.", { of: 2 }),
          w("nōn", null, "nōn", "not", "not", "adverb"),
          w("laudat", "verb", "laudō", "praise", "(she) praises", "3rd sg. pres.", { after: "." })],
          [["virī", 2, "nom. pl.", "who-whom", "The men are the ones not praised: the object takes <i>virōs</i>. <i>Virī</i> would be a subject."],
           ["avārī", 3, "nom. pl.", "describes", "<i>Avārōs</i> must match <i>virōs</i>: accusative plural, <b>-ōs</b>."],
           ["laudant", 5, "3rd pl. pres.", "number", "“My daughter” is one: <i>laudat</i>, with <b>-t</b>."],
           ["meam", 1, "acc. sg.", "describes", "<i>Mea</i> goes with <i>Fīlia</i>, the subject: the nominative, <i>mea</i>."]],
          ["not", "<i>Nōn</i> goes right before the word it says “not” to: <i>nōn laudat</i>. And <i>mea</i> stays by <i>Fīlia</i>, <i>avārōs</i> by <i>virōs</i>."],
          "Romans usually put the verb last, with <i>nōn</i> right before it: <i>nōn laudat</i>.",
          [{ say: "The men get the action, or here they do not. Which ending does an object take?", eliminates: "who-whom" },
           { say: "“My daughter” is one. Which ending does the verb take?", eliminates: "number" }],
          "“My daughter” is the subject: <i>Fīlia mea</i>, with <i>laudat</i>. The men are the object: <i>virōs avārōs</i>. <i>Nōn</i> stands right before the verb.")
      ]
    }
  ];

  /* ------------------------------------------------------------------ export */
  (root.CD_MORE = root.CD_MORE || {})["6f"] = {
    chapter: 6,
    grade: 6,
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
