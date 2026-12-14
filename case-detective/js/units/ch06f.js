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
 * 'choice' (some with the one-gap chart of js/verbdrill.js), and in each mock paper four tile questions of type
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
 *     c6-fmockb  Semester Final: Mock Paper B. A second paper with new questions, in the same five parts and the
 *                same marks: Part 1 sounds (c, consonant v, a word with no diphthong), Part 2 words (ōtium,
 *                dēbēre, vester, discipula), Part 3 charts and endings (the present of moneō and the future of
 *                habeō in a chart, fortūna bona in the dative and ablative plural, the old poet's genitive, a
 *                neuter plural, the vocative bone amīce), Part 4 the future and the imperfect, Part 5 sentences
 *                both ways.
 *   ]
 * }
 *
 * The verb questions of the mock papers' parts 3 and 4 are the game's own: CD_VERB_DRILL.question() made them
 * from the checked verb table (js/verbs.js), and only their ids were changed (c6-fmock-8, -9, -14 to -17;
 * c6-fmockb-8, -9, -14 to -17).
 *
 * Words: chapters 1 to 6 of the vocabulary file only, every lemma a headword of that file letter for letter,
 * macrons as the book prints them; the sentences use the forms of chapters 1 to 5 (the present, imperfect and
 * future of the first and second conjugations and of sum; the first and second declensions). Every question and
 * sentence is the game's own; none is copied from a class's sheet.
 * Option keys: a Latin card's key is its form or entry (latin: true); an English card has a short key of its own.
 * (2.13.1) The alibis (whyNot) and case notes (why) teach the step and the rule, not the answer alone.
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
      /* (2.13) a test paper: the casebook lists it under Tests */
      group: "test",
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
            "poēta, poētae, m.": "<i>Poēta, poētae, m.</i> is “poet”. The prompt asks for “sailor”: <i>nauta</i>, the other man’s word in -a of chapter 2.",
            "nauta, nautārum, m.": "<i>Nautārum</i> is the genitive plural, “of the sailors”. The second part of an entry is the genitive singular: <i>nautae</i>."
          },
          clues: [
            { say: "In Rome, sailors were men. Which gender is that?", eliminates: "nauta, nautae, f." },
            { say: "The second part of an entry is the genitive <b>singular</b>: “of the sailor”.", eliminates: "nauta, nautārum, m." }
          ],
          why: "Give what a quiz wants: the nominative, the genitive singular and the gender. A man’s word in -a, like <i>poēta</i>, is masculine: <b>nauta, nautae, m.</b>, “sailor”." },
        { id: "c6-fwords-2", type: "choice", shuffle: true,
          prompt: "What does <i>vitium</i> mean?",
          options: says([["vice", "fault, crime, vice"], ["life", "life"], ["word", "word"], ["danger", "danger, risk"]]), answer: "vice",
          whyNot: {
            life: "“Life” is <i>vīta, vītae, f.</i>: a long ī and the ending -a. <i>Vitium</i> has a short i and ends in -ium: another word.",
            word: "“Word” is <i>verbum, verbī, n.</i>, from chapter 5: think of English “verb”. <i>Vitium</i> gives English “vice”.",
            danger: "“Danger, risk” is <i>perīculum, perīculī, n.</i>, from chapter 4: think of English “peril”. <i>Vitium</i> gives English “vice”."
          },
          clues: [
            { say: "<i>Vīta</i>, “life”, has a long ī and ends in -a. <i>Vitium</i> ends in -ium.", eliminates: "life" },
            { say: "Think of the English word “vice”.", eliminates: "word" }
          ],
          why: "Look for an English word that comes from it: <i>vitium</i> gives “vice”. <b>vitium, vitiī, n.</b> is “fault, crime, vice”: chapter 6’s word, a neuter like <i>officium</i>." },
        { id: "c6-fwords-3", type: "choice", shuffle: true,
          prompt: "Which is “I remain, I stay”?",
          options: forms(["remaneō", "remanēre", "remanet", "remanēbō"]), answer: "remaneō",
          whyNot: {
            "remanēre": "<i>Remanēre</i> ends in <b>-re</b>: the second principal part, “to remain”. “I ___” is the first part, in <b>-ō</b>.",
            "remanet": "<i>Remanet</i> ends in a lone <b>-t</b>: “he / she / it remains”. The prompt says “I”, and “I” ends in <b>-ō</b>.",
            "remanēbō": "<i>Remanēbō</i> has the future’s <b>-bō</b>: “I will remain”. The prompt says “I remain”: the present, with no sign."
          },
          clues: [
            { say: "“To ___” is the second principal part, the one in <b>-re</b>. “I ___” is the first.", eliminates: "remanēre" },
            { say: "“I remain” ends in <b>-ō</b>, but without the future’s <b>-b-</b>.", eliminates: "remanēbō" }
          ],
          why: "Find the person in the English: “I”. The present has no sign, and “I” ends in <b>-ō</b>: the first principal part, <b>remaneō</b>, “I remain, I stay”." },
        { id: "c6-fwords-4", type: "choice", shuffle: true,
          prompt: "Which is “to overcome”?",
          options: forms(["superāre", "superō", "superat", "superābat"]), answer: "superāre",
          whyNot: {
            "superō": "<i>Superō</i> ends in <b>-ō</b>: “I overcome”, the first principal part. “To ___” is the second, in <b>-re</b>.",
            "superat": "<i>Superat</i> ends in <b>-t</b>: “he / she / it overcomes”. The “to” form never says who: it ends in <b>-re</b>.",
            "superābat": "<i>Superābat</i> has <b>-bā-</b> and <b>-t</b>: “he / she / it was overcoming”, the imperfect. The “to” form never says who or when."
          },
          clues: [
            { say: "“To ___” is the second principal part: here it ends in <b>-re</b>.", eliminates: "superō" },
            { say: "“To ___” names no person, so it has no <b>-t</b>.", eliminates: "superat" }
          ],
          why: "The “to” form is the infinitive, the second principal part, and it ends in <b>-re</b>. It never says who or when: <b>superāre</b>, “to overcome”." },
        { id: "c6-fwords-5", type: "choice", shuffle: true,
          prompt: "Which is the full entry of <i>perīculum</i>, “danger”?",
          options: forms(["perīculum, perīculī, n.", "perīculum, perīculī, m.", "perīculum, perīcula, n.", "perīculus, perīculī, m."]), answer: "perīculum, perīculī, n.",
          whyNot: {
            "perīculum, perīculī, m.": "This card says <b>m.</b>, masculine. A noun of the second declension in <b>-um</b> is neuter, like <i>bellum</i>: <i>perīculum</i> is n.",
            "perīculum, perīcula, n.": "<i>Perīcula</i> is the plural, “dangers”. The second part of an entry is the genitive singular: <i>perīculī</i>.",
            "perīculus, perīculī, m.": "There is no <i>perīculus</i>. An entry starts with the nominative, and the prompt gives it: <i>perīculum</i>, in <b>-um</b>."
          },
          clues: [
            { say: "Nouns of the second declension in <b>-um</b> are neuter.", eliminates: "perīculum, perīculī, m." },
            { say: "The second part of an entry is the genitive <b>singular</b>: “of the danger”.", eliminates: "perīculum, perīcula, n." }
          ],
          why: "Give the nominative, the genitive singular and the gender. A second declension noun in <b>-um</b> is neuter: <b>perīculum, perīculī, n.</b>, “danger, risk”." },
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
          why: "Start with “I ___”, then the “to” form in <b>-re</b>, then the last two parts, learned by heart: <b>videō, vidēre, vīdī, vīsum</b>, as on your chapter 1 sheet." },
        { id: "c6-fwords-7", type: "choice", shuffle: true,
          prompt: "Which word means “enough, sufficient”?",
          options: forms(["satis", "sānus, sāna, sānum", "salvus, salva, salvum", "saepe"]), answer: "satis",
          whyNot: {
            "sānus, sāna, sānum": "<i>Sānus, sāna, sānum</i> is “sound, healthy, sane”, with three endings. The word you want never changes its ending.",
            "salvus, salva, salvum": "<i>Salvus, salva, salvum</i> is “safe, sound”, with three endings. The word you want never changes its ending.",
            "saepe": "<i>Saepe</i> is chapter 1’s “often”: it says how often, not how much."
          },
          clues: [
            { say: "<i>Saepe</i> is chapter 1’s “often”.", eliminates: "saepe" },
            { say: "The word you want never changes its ending: it has no <i>-us, -a, -um</i>.", eliminates: "sānus, sāna, sānum" }
          ],
          why: "Look for the word with no endings to change: <b>satis</b>, “enough, sufficient”. A word that never changes its ending is indeclinable: mark it so on a quiz." },
        { id: "c6-fwords-8", type: "choice", shuffle: true,
          prompt: "Which word means “free”?",
          options: forms(["līber, lībera, līberum", "liber, librī, m.", "salvus, salva, salvum", "plēnus, plēna, plēnum"]), answer: "līber, lībera, līberum",
          whyNot: {
            "liber, librī, m.": "<i>Liber, librī, m.</i>, with a short i, is the noun “book”: it drops its e. “Free” is the describing word, with a long ī.",
            "salvus, salva, salvum": "<i>Salvus, salva, salvum</i> is “safe, sound”. “Free” is the look-alike of <i>liber</i>, “book”, with a long ī.",
            "plēnus, plēna, plēnum": "<i>Plēnus, plēna, plēnum</i> is “full, abundant, generous”. “Free” is the card in <b>-er</b> with a long ī."
          },
          clues: [
            { say: "A long ī is the describing word, “free”. A short i is a noun.", eliminates: "liber, librī, m." },
            { say: "<i>Plēnus</i> is “full”.", eliminates: "plēnus, plēna, plēnum" }
          ],
          why: "Look at the long mark and the endings. A long ī and three endings make the describing word: <b>līber, lībera, līberum</b>, “free”. <i>Liber, librī</i> is a book." },
        { id: "c6-fwords-9", type: "choice", shuffle: true,
          prompt: "Which word means “there”?",
          options: forms(["ibi", "ubi", "tum", "nunc"]), answer: "ibi",
          whyNot: {
            "ubi": "<i>Ubi</i> is “where, when”, or “where?” in a question. It asks for the place; “there” names it.",
            "tum": "<i>Tum</i> is “then, at that time”: it tells a time. “There” tells a place.",
            "nunc": "<i>Nunc</i> is “now, at present”: it tells a time. “There” tells a place."
          },
          clues: [
            { say: "<i>Ubi</i> asks “where?”. The answer is “there”.", eliminates: "ubi" },
            { say: "<i>Tum</i> and <i>nunc</i> tell a time, not a place.", eliminates: "nunc" }
          ],
          why: "Ask: a place or a time? “There” is a place: <b>ibi</b>. Its look-alike <i>ubi</i> asks “where?”, and <i>ibi</i> answers it." },
        { id: "c6-fwords-10", type: "choice", shuffle: true,
          prompt: "<i>Dē culpā tuā saepe cōgitābam.</i> What does <i>dē</i> mean here?",
          options: says([["about", "about, concerning"], ["outof", "from out of"], ["without", "without"], ["because", "on account of"]]), answer: "about",
          whyNot: {
            outof: "“From out of” is another little word, of a later chapter. With a verb of thinking, <i>dē</i> means “about”.",
            without: "“Without” is <i>sine</i>, from chapter 2. You think about a fault: with a verb of thinking, <i>dē</i> means “about”.",
            because: "“On account of” is <i>propter</i>, which takes the accusative. Here <i>culpā</i> is ablative, after <i>dē</i>."
          },
          clues: [
            { say: "“Without” is <i>sine</i>.", eliminates: "without" },
            { say: "You think <b>about</b> something, not out of it.", eliminates: "outof" }
          ],
          why: "Look at the verb: <i>cōgitābam</i>, “I used to think”. With a verb of thinking, <i>dē</i> and the ablative mean <b>“about, concerning”</b>: “I often used to think about your fault.”" },
        { id: "c6-fwords-11", type: "choice", shuffle: true,
          prompt: "What does <i>paucī</i> mean?",
          options: says([["few", "few, a few"], ["little", "little, small"], ["many", "many, much"], ["foolish", "foolish"]]), answer: "few",
          whyNot: {
            little: "“Small, little” is <i>parvus, parva, parvum</i>. It says how big, not how many.",
            many: "“Many, much” is <i>multus</i>. <i>Paucī</i> is its opposite: it counts too, but it says not many.",
            foolish: "“Foolish” is <i>stultus</i>: it tells what someone is like. <i>Paucī</i> counts how many."
          },
          clues: [
            { say: "<i>Paucī</i> is usually plural: it counts people or things.", eliminates: "little" },
            { say: "<i>Multī</i> is “many”. <i>Paucī</i> is its opposite.", eliminates: "many" }
          ],
          why: "Ask: does it count, or say how big? <i>Paucī</i> counts, usually in the plural: <b>paucī, paucae, pauca</b>, “few, a few”. <i>Paucī amīcī</i>: few friends." },
        { id: "c6-fwords-12", type: "choice", shuffle: true,
          prompt: "What does <i>fīliī fīliaeque</i> mean?",
          options: says([["and", "sons and daughters"], ["or", "sons or daughters"], ["without", "sons without daughters"], ["of", "the daughters’ sons"]]), answer: "and",
          whyNot: {
            or: "“Or” would give a choice. <b>-que</b> on the end of a word means “and”: <i>fīliaeque</i> is “and daughters”.",
            without: "“Without” is <i>sine</i>, a word of its own that stands before its noun. <b>-que</b> on the end of a word means “and”.",
            of: "“Of the daughters” would be <i>fīliārum</i>, with <b>-ārum</b>. Here <i>fīliae</i> is the plural “daughters”, like <i>fīliī</i>, “sons”."
          },
          clues: [
            { say: "<i>-que</i> is chapter 6’s little “and”.", eliminates: "or" },
            { say: "<i>Fīliae</i> has no <b>-ārum</b>: it is not “of the daughters”.", eliminates: "of" }
          ],
          why: "Take <b>-que</b> off the end of a word and put “and” before that word: <i>fīliī fīliaeque</i> is <i>fīliī et fīliae</i>, “sons and daughters”." },
        { id: "c6-fwords-13", type: "choice", shuffle: true,
          prompt: "Which is “to the goddesses”?",
          options: forms(["deābus", "dīs", "deae", "deārum"]), answer: "deābus",
          whyNot: {
            "dīs": "<i>Dīs</i> is “to the gods”, from <i>deus</i>, the god. Goddesses come from <i>dea</i>.",
            "deae": "<i>Deae</i> is one goddess, “of” or “to the goddess”, or “the goddesses” as the subject. “To the goddesses” takes <i>dea</i>’s <b>-ābus</b>.",
            "deārum": "<i>Deārum</i> ends in <b>-ārum</b>: “of the goddesses”. “To” asks for the dative, and “of” is the genitive."
          },
          clues: [
            { say: "<i>Dīs</i> comes from <i>deus</i>, the god.", eliminates: "dīs" },
            { say: "“Of the goddesses” ends in <b>-ārum</b>.", eliminates: "deārum" }
          ],
          why: "“To” asks for the dative. The dative plural of <i>dea</i> is the special <b>-ābus</b>, which keeps the goddesses apart from the gods, <i>dīs</i>: <b>deābus</b>." },
        { id: "c6-fwords-14", type: "choice", shuffle: true,
          prompt: "Which is the entry of “ambush, plot, treachery”?",
          options: forms(["īnsidiae, īnsidiārum, f. pl.", "īnsidia, īnsidiae, f.", "īnsidiae, īnsidiārum, m. pl.", "tyrannus, tyrannī, m."]), answer: "īnsidiae, īnsidiārum, f. pl.",
          whyNot: {
            "īnsidia, īnsidiae, f.": "This card gives the word a singular, <i>īnsidia</i>. It has none: it is always plural, <i>īnsidiae, īnsidiārum</i>.",
            "īnsidiae, īnsidiārum, m. pl.": "This card says <b>m.</b> But the word goes like <i>puellae, puellārum</i>: a feminine of the first declension.",
            "tyrannus, tyrannī, m.": "<i>Tyrannus, tyrannī, m.</i> is “absolute ruler, tyrant”: a person, not a plot."
          },
          clues: [
            { say: "This noun is always plural.", eliminates: "īnsidia, īnsidiae, f." },
            { say: "Like most nouns of the first declension, it is feminine.", eliminates: "īnsidiae, īnsidiārum, m. pl." }
          ],
          why: "Watch for the nouns that are always plural. <b>īnsidiae, īnsidiārum, f. pl.</b> is “ambush, plot, treachery”, plural in form even for one ambush." },
        { id: "c6-fwords-15", type: "choice", shuffle: true,
          prompt: "What does <i>quārē</i> mean?",
          options: says([["why", "therefore, wherefore, why"], ["where", "where?"], ["when", "when"], ["now", "now, at present"]]), answer: "why",
          whyNot: {
            where: "“Where?” is <i>ubi</i>. <i>Quārē</i> means “because of which thing”: it asks for a reason, not a place.",
            when: "“When” is <i>quandō</i>, from chapter 5 (or <i>ubi</i>). <i>Quārē</i> asks for a reason, not a time.",
            now: "“Now” is <i>nunc</i>: a time. <i>Quārē</i> means “because of which thing”: a reason."
          },
          clues: [
            { say: "<i>Ubi</i> is “where?”.", eliminates: "where" },
            { say: "<i>Nunc</i> is “now”.", eliminates: "now" }
          ],
          why: "Read it as “because of which thing”: a reason. So <b>quārē</b> is “therefore, wherefore, why”." },
        { id: "c6-fwords-16", type: "choice", shuffle: true,
          prompt: "Which is the full entry of “beautiful, handsome”?",
          options: forms(["pulcher, pulchra, pulchrum", "pulcher, pulchera, pulcherum", "pulchrus, pulchra, pulchrum", "līber, lībera, līberum"]), answer: "pulcher, pulchra, pulchrum",
          whyNot: {
            "pulcher, pulchera, pulcherum": "<i>Pulcher</i> drops its e: <i>pulchra, pulchrum</i>. <i>Līber</i> is the one that keeps it.",
            "pulchrus, pulchra, pulchrum": "There is no <i>pulchrus</i>: the masculine is <i>pulcher</i>, like <i>noster</i>.",
            "līber, lībera, līberum": "<i>Līber, lībera, līberum</i> is “free”, and it keeps its e. “Beautiful” is <i>pulcher</i>, which drops it."
          },
          clues: [
            { say: "<i>Līber</i> is “free”.", eliminates: "līber, lībera, līberum" },
            { say: "Like <i>noster, nostra, nostrum</i>, it drops its e.", eliminates: "pulcher, pulchera, pulcherum" }
          ],
          why: "Read the second ending: does the e stay? Like <i>noster, nostra, nostrum</i>, <i>pulcher</i> drops it: <b>pulcher, pulchra, pulchrum</b>, “beautiful, handsome”." }
      ]
    },

    /* ============================ FILE 8: THE MOCK PAPER ============================ */
    {
      id: "c6-fmock", n: 8, title: "Semester Final: Mock Paper A",
      /* (2.13) a test paper: the casebook lists it under Tests */
      group: "test",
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
            sure: "The s of “sure” is sh. Latin <i>s</i> is never sh: it always sounds as in “sing”.",
            vision: "The s of “vision” is zh. Latin <i>s</i> is never zh: <i>rosa</i> has the s of “sing”."
          },
          clues: [
            { say: "Latin s is never sh.", eliminates: "sure" },
            { say: "Between two vowels English often says z. Latin does not.", eliminates: "rise" }
          ],
          why: "Say every Latin <b>s</b> as in “sing”, even between two vowels: <i>ro-sa</i>, never “ro-za”." },
        { id: "c6-fmock-2", type: "choice", shuffle: true,
          prompt: "The <b>ae</b> of <i>caelum</i>, “sky”, sounds like the vowel of which word?",
          options: says([["aisle", "aisle"], ["say", "say"], ["see", "see"], ["cat", "cat"]]), answer: "aisle",
          whyNot: {
            say: "The sound of “say” is Latin’s long ē, as in <i>vērus</i>. Here the letters are <b>ae</b>, not ē.",
            see: "The sound of “see” is Latin’s long ī, as in <i>vīta</i>. Here the letters are <b>ae</b>, not ī.",
            cat: "<b>ae</b> is not a plain a. It is a diphthong: two vowels said together as one sound."
          },
          clues: [
            { say: "<b>ae</b> is a diphthong: two vowels said together as one sound.", eliminates: "cat" },
            { say: "The sound of “see” is Latin’s long ī.", eliminates: "see" }
          ],
          why: "Read <b>ae</b> as one sound, a diphthong: say it like the ai of “aisle”. <i>Cae-lum</i> is “kai-lum”." },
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
          why: "Count the vowels and the diphthongs: each makes one syllable. <b>ia</b> is two vowels, not a diphthong, so <i>glō-ri-a</i> has <b>three</b>." },

        /* part 2: words (four questions, 1 point each) */
        { id: "c6-fmock-4", type: "choice", shuffle: true,
          prompt: "Which is “a fool”, with its gender?",
          options: forms(["stultus, stultī, m.", "stultus, stulta, stultum", "stultus, stultī, n.", "vir, virī, m."]), answer: "stultus, stultī, m.",
          whyNot: {
            "stultus, stulta, stultum": "That is the describing word “foolish”, with its three genders. “A fool”, the noun, is <i>stultus, stultī, m.</i>",
            "stultus, stultī, n.": "This card says <b>n.</b>, neuter. A second declension noun in <b>-us</b> is masculine: <i>stultus, stultī, m.</i>",
            "vir, virī, m.": "<i>Vir, virī, m.</i> is “man”, and it does not say foolish. “A fool” has its own noun: <i>stultus, stultī, m.</i>"
          },
          clues: [
            { say: "A noun’s entry has two parts and a gender. A describing word’s has three endings.", eliminates: "stultus, stulta, stultum" },
            { say: "Nouns of the second declension in <b>-us</b> are masculine.", eliminates: "stultus, stultī, n." }
          ],
          why: "A noun’s entry has two parts and a gender; a describing word’s has three endings. “A fool” is the noun: <b>stultus, stultī, m.</b>" },
        { id: "c6-fmock-5", type: "choice", shuffle: true,
          prompt: "Which is “to blame”?",
          options: forms(["culpāre", "culpō", "culpa", "culpat"]), answer: "culpāre",
          whyNot: {
            "culpō": "<i>Culpō</i> ends in <b>-ō</b>: “I blame”, the first principal part. “To ___” ends in <b>-re</b>.",
            "culpa": "<i>Culpa, culpae, f.</i> is the noun “fault, blame”. “To blame” is a verb, and its “to” form ends in <b>-re</b>.",
            "culpat": "<i>Culpat</i> ends in <b>-t</b>: “he / she / it blames”. The “to” form never says who: it ends in <b>-re</b>."
          },
          clues: [
            { say: "Here “to ___” ends in <b>-re</b>.", eliminates: "culpō" },
            { say: "A noun in -a is no verb.", eliminates: "culpa" }
          ],
          why: "Look for <b>-re</b>: the “to” form, the second principal part. So “to blame” is <b>culpāre</b>, “to blame, to censure”." },
        { id: "c6-fmock-6", type: "choice", shuffle: true,
          prompt: "What does <i>igitur</i> mean?",
          options: says([["therefore", "therefore, consequently"], ["ifever", "if ever"], ["then", "then, at that time"], ["today", "today"]]), answer: "therefore",
          whyNot: {
            ifever: "“If ever” is <i>sī quandō</i>, built on <i>sī</i>, “if”. <i>Igitur</i> has no <i>sī</i> in it.",
            then: "“Then, at that time” is <i>tum</i>. <i>Igitur</i> tells a result, not a time.",
            today: "“Today” is <i>hodiē</i>. <i>Igitur</i> tells a result, not a day."
          },
          clues: [
            { say: "<i>Tum</i> is “then”.", eliminates: "then" },
            { say: "<i>Hodiē</i> is “today”.", eliminates: "today" }
          ],
          why: "Ask what <i>igitur</i> does: it gives the result of what came before, <b>“therefore, consequently”</b>. It usually stands second in its sentence." },
        { id: "c6-fmock-7", type: "choice", shuffle: true,
          prompt: "What does <i>tolerō, tolerāre</i> mean?",
          options: says([["bear", "to bear, to endure"], ["able", "to be able"], ["remain", "to remain"], ["overcome", "to overcome"]]), answer: "bear",
          whyNot: {
            able: "“To be able” is <i>possum, posse</i>. Think of English “tolerate”: it comes from <i>tolerō</i>.",
            remain: "“To remain” is <i>remaneō, remanēre</i> (or <i>maneō, manēre</i>). Think of English “tolerate”: it comes from <i>tolerō</i>.",
            overcome: "“To overcome” is <i>superō, superāre</i>. Think of English “tolerate”: it comes from <i>tolerō</i>."
          },
          clues: [
            { say: "“To be able” is <i>possum, posse</i>.", eliminates: "able" },
            { say: "“To remain” is <i>maneō</i> or <i>remaneō</i>.", eliminates: "remain" }
          ],
          why: "Think of English “tolerate”: <b>tolerō, tolerāre</b> is “to bear, to endure”, chapter 6. It goes like <i>laudō</i>." },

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
          why: "<i>errātis</i> is the <b>2nd person plural of the present</b>: the stem <i>errā-</i> plus the ending <b>-tis</b>. It means “you (pl.) wander”.",
          whyNot: {
            "imp.pl": "<i>errāte</i> is the imperative plural: “wander!” The empty row is “you (pl.)”: <b>-tis</b>.",
            "imp.sg": "<i>errā</i> is the imperative singular: “wander!” The empty row is “you (pl.)”: <b>-tis</b>.",
            "inf.pres": "<i>errāre</i> is the infinitive: “to wander”. The empty row is “you (pl.)”: <b>-tis</b>."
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
            "inf.pres": "<i>esse</i> is the infinitive: “to be”. The empty row is “they”: <b>-nt</b>.",
            "pres.3s": "<i>est</i> is “he / she / it is”. The empty row is “they”: <b>-nt</b>.",
            "pres.2p": "<i>estis</i> is “you (pl.) are”. The empty row is “they”: <b>-nt</b>."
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
            "nautae avārae": "<i>Nauta</i> ends in -a, but a sailor is a man, so its describing word is masculine: <i>avārō</i>. It matches the gender, not the letters.",
            "nautō avārō": "<i>Nautō</i> borrows the second declension’s <b>-ō</b>. <i>Nauta</i> keeps its own first declension: its dative singular is <i>nautae</i>.",
            "nautīs avārīs": "<i>Nautīs avārīs</i>, in <b>-īs</b>, is “to the greedy sailors”: more than one. The prompt has one sailor."
          },
          clues: [
            { say: "One sailor: not the plural <b>-īs</b>.", eliminates: "nautīs avārīs" },
            { say: "<i>Nauta</i> keeps the endings of its own declension, the first.", eliminates: "nautō avārō" }
          ],
          why: "“To” asks for the dative singular. Each word keeps its own declension: <i>nauta</i> takes <b>-ae</b>, and masculine <i>avārus</i> takes <b>-ō</b>: <b>nautae avārō</b>." },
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
          why: "Calling to someone takes the vocative. <i>Meus</i> becomes <i>mī</i>, and a noun in <b>-ius</b> calls with one long <b>-ī</b>: <b>mī fīlī</b>. Other nouns in -us end in -e: <i>amīce</i>." },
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
          why: "“Of” asks for the genitive plural. <i>Perīculum</i> is second declension, and its describing word matches it: both take <b>-ōrum</b>, <b>perīculōrum magnōrum</b>." },
        { id: "c6-fmock-13", type: "choice", shuffle: true,
          prompt: "Which is “with great anger” (the ablative)?",
          options: forms(["magnā īrā", "magna īra", "magnae īrae", "magnam īram"]), answer: "magnā īrā",
          whyNot: {
            "magna īra": "With a short a it is the nominative (or the vocative). The ablative singular has a long ā: <i>magnā īrā</i>.",
            "magnae īrae": "<i>Magnae īrae</i> is “of great anger” or “to great anger”, or more than one anger.",
            "magnam īram": "<i>Magnam īram</i>, in <b>-am</b>, is the accusative: the direct object. The prompt asks for the ablative, “with”."
          },
          clues: [
            { say: "The ablative singular of the first declension ends in a long <b>-ā</b>.", eliminates: "magnam īram" },
            { say: "The long mark matters: <i>īra</i> and <i>īrā</i> are different cases.", eliminates: "magna īra" }
          ],
          why: "“With” asks for the ablative. The first declension’s ablative singular ends in a long <b>-ā</b>, in both words: <b>magnā īrā</b>. Write the macrons." },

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
            "impf.3p": "The imperfect would be <i>servābant</i>. But <i>servābunt</i> is the future.",
            "pres.3p": "The present would be <i>servant</i>. But <i>servābunt</i> is the future.",
            "fut.3s": "The singular would be <i>servābit</i>. But <i>servābunt</i> ends in <b>-nt</b>: “they”."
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
            "fut.2p": "The future would be <i>habēbitis</i>. But <i>habēbātis</i> is the imperfect.",
            "pres.2p": "The present would be <i>habētis</i>. But <i>habēbātis</i> is the imperfect.",
            "impf.2s": "The singular would be <i>habēbās</i>. But <i>habēbātis</i> ends in <b>-tis</b>: “you (pl.)”."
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
            "impf.2s": "The imperfect would be <i>remanēbās</i>. But <i>remanēbis</i> is the future.",
            "pres.2s": "The present would be <i>remanēs</i>. But <i>remanēbis</i> is the future.",
            "fut.2p": "The plural would be <i>remanēbitis</i>. But <i>remanēbis</i> ends in <b>-s</b>: “you (sg.)”."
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
          why: "<i>terrēbāmus</i> is the <b>1st person plural of the imperfect</b>: the stem <i>terrē-</i>, the sign <b>-bā-</b> and the ending <b>-mus</b>.",
          whyNot: {
            "fut.1p": "“We were frightening” is the imperfect. <i>terrēbimus</i> is the future: “we will frighten”.",
            "pres.1p": "“We were frightening” is the imperfect. <i>terrēmus</i> is the present: “we frighten”.",
            "impf.1s": "<i>terrēbam</i> is “I was frightening”. Here “we” ends in <b>-mus</b>."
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
    },

    /* ============================ FILE 9: MOCK PAPER B ============================ */
    {
      id: "c6-fmockb", n: 9, title: "Semester Final: Mock Paper B",
      /* (2.13) a test paper: the casebook lists it under Tests */
      group: "test",
      blurb: "A second practice final, with new questions: the same five parts as Paper A.",
      /* the points of each question in order: 1 in parts 1 to 4, 2 in part 5 */
      marks: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2],
      briefing: [
        { mood: "wave",
          say: "Here is a second practice paper for your semester final: new questions, the same five parts as Paper A." },
        { mood: "point", show: "recap",
          say: "Sounds, words, charts and endings, the new tenses, and sentences both ways." },
        { mood: "think",
          say: "Parts 1 to 4 earn 1 point a question, and Part 5 earns 2. A question earns its points when your first answer is right: 25 points in all." },
        { mood: "proud", say: "Check every ending before you answer: the ending tells you who, how many and when. Good luck, detective!" }
      ],
      recap: {
        kind: "signs", heading: "Paper B: the same five parts",
        items: [
          { sign: "qu", tense: "Part 1: sounds", example: "quārē", meaning: "why", endings: "" },
          { sign: "n.", tense: "Part 2: words and genders", example: "cōnsilium, cōnsiliī, n.", meaning: "plan, advice", endings: "" },
          { sign: "-ōrum", tense: "Part 3: charts and endings", example: "amīcōrum bonōrum", meaning: "of good friends", endings: "" },
          { sign: "-bā-", tense: "Part 4: the future and the imperfect", example: "vocābant", meaning: "they used to call", endings: "" },
          { sign: "⇄", tense: "Part 5: sentences both ways", example: "Fīlius meus valet", meaning: "My son is well", endings: "" }
        ]
      },
      questions: [
        /* part 1: sounds (three questions, 1 point each) */
        { id: "c6-fmockb-1", type: "choice", shuffle: true,
          prompt: "How does the c of <i>cēnō</i>, “I dine”, sound?",
          options: says([["cat", "like the c of “cat”: a k"], ["cent", "like the c of “cent”: an s"], ["chin", "like the ch of “chin”"], ["ocean", "like the c of “ocean”: sh"]]), answer: "cat",
          whyNot: {
            cent: "English softens c before e and i, as in “cent”. Latin never does: its c is always a k.",
            chin: "Latin c is never ch. That is how Italian says it today, not how the Romans did.",
            ocean: "The c of “ocean” is sh. Latin <i>c</i> is never sh: it is always a k, as in “cat”."
          },
          clues: [
            { say: "Latin c is never sh.", eliminates: "ocean" },
            { say: "Before e and i English often softens c to an s. Latin does not.", eliminates: "cent" }
          ],
          why: "Say every Latin <b>c</b> hard, as in “cat”, before every vowel: <i>cē-nō</i> begins with a k sound." },
        { id: "c6-fmockb-2", type: "choice", shuffle: true,
          prompt: "How does the v of <i>valē</i>, “goodbye”, sound?",
          options: says([["wine", "like the w of “wine”"], ["vine", "like the v of “vine”"], ["fine", "like the f of “fine”"], ["bat", "like the b of “bat”"]]), answer: "wine",
          whyNot: {
            vine: "English v is a later sound. A Roman’s consonant v sounded as w.",
            fine: "Latin has its own f, as in <i>fāma</i>. The v is a different sound: a w.",
            bat: "Latin has its own b, as in <i>bonus</i>. The v is a w."
          },
          clues: [
            { say: "Latin has its own f, as in <i>fāma</i>.", eliminates: "fine" },
            { say: "Latin has its own b, as in <i>bonus</i>.", eliminates: "bat" }
          ],
          why: "Consonant <b>v</b> sounds as w: <i>valē</i> begins like “wa”, and <i>vīta</i> like “wee”." },
        { id: "c6-fmockb-3", type: "choice", shuffle: true,
          prompt: "Which word has <b>no</b> diphthong?",
          options: forms(["poēta", "caelum", "nauta", "poena"]), answer: "poēta",
          whyNot: {
            caelum: "<b>ae</b> is a diphthong: <i>cae-lum</i>, two syllables.",
            nauta: "<b>au</b> is a diphthong, like the ow of “now”: <i>nau-ta</i>.",
            poena: "<b>oe</b> is a diphthong, like the oi of “oil”: <i>poe-na</i>, two syllables."
          },
          clues: [
            { say: "<b>au</b>, as in “now”, is one of Latin’s diphthongs.", eliminates: "nauta" },
            { say: "<b>ae</b> is one of Latin’s diphthongs too.", eliminates: "caelum" }
          ],
          why: "Look at the long mark: in <b>poēta</b> it shows that o and ē are two vowels, said apart: <i>po-ē-ta</i>. <i>Poena</i> has the diphthong <b>oe</b>: <i>poe-na</i>." },

        /* part 2: words (four questions, 1 point each) */
        { id: "c6-fmockb-4", type: "choice", shuffle: true,
          prompt: "Which is “leisure, peace”, with its gender?",
          options: forms(["ōtium, ōtiī, n.", "ōtium, ōtiī, m.", "ōtia, ōtiae, f.", "officium, officiī, n."]), answer: "ōtium, ōtiī, n.",
          whyNot: {
            "ōtium, ōtiī, m.": "This card says <b>m.</b>, masculine. A noun of the second declension in <b>-um</b> is neuter: <i>ōtium</i> is n.",
            "ōtia, ōtiae, f.": "There is no <i>ōtia, ōtiae</i>: the word ends in <b>-um</b>. <i>Ōtia</i> is only its plural.",
            "officium, officiī, n.": "<i>Officium, officiī, n.</i> is “duty, service”. It goes the same way, but “leisure, peace” is <i>ōtium</i>."
          },
          clues: [
            { say: "<i>Officium</i> is “duty”.", eliminates: "officium, officiī, n." },
            { say: "Second declension nouns in <b>-um</b> are neuter.", eliminates: "ōtium, ōtiī, m." }
          ],
          why: "Give the nominative, the genitive singular and the gender. A second declension noun in <b>-um</b> is neuter: <b>ōtium, ōtiī, n.</b>, “leisure, peace”." },
        { id: "c6-fmockb-5", type: "choice", shuffle: true,
          prompt: "What does <i>dēbēre</i> mean?",
          options: says([["to", "to owe; ought, must"], ["i", "I owe; I ought, I must"], ["give", "to give"], ["have", "to have"]]), answer: "to",
          whyNot: {
            i: "“I owe, I ought” is <i>dēbeō</i>, the first principal part. <i>Dēbēre</i>, in <b>-re</b>, is “to ___”.",
            give: "“To give” is <i>dare</i>. Think of English “debt”: <i>dēbēre</i> is about owing.",
            have: "“To have” is <i>habēre</i>. Think of English “debt”: <i>dēbēre</i> is about owing."
          },
          clues: [
            { say: "A verb in <b>-re</b> is “to ___”.", eliminates: "i" },
            { say: "“To give” is <i>dare</i>.", eliminates: "give" }
          ],
          why: "Read the ending: <b>-re</b> is the “to” form, the second principal part. So <b>dēbēre</b> is “to owe; ought, must”, and <i>dēbeō</i> is “I owe, I ought”." },
        { id: "c6-fmockb-6", type: "choice", shuffle: true,
          prompt: "What does <i>vester, vestra, vestrum</i> mean?",
          options: says([["yours", "your, yours (of you all)"], ["ours", "our, ours"], ["mine", "my, mine"], ["free", "free"]]), answer: "yours",
          whyNot: {
            ours: "“Our, ours” is <i>noster, nostra, nostrum</i>. <i>Vester</i> is its partner, for “you (pl.)”.",
            mine: "“My, mine” is <i>meus, mea, meum</i>: it belongs to “I”. <i>Vester</i> belongs to “you (pl.)”.",
            free: "“Free” is <i>līber, lībera, līberum</i>. <i>Vester</i> tells whose: it belongs to “you (pl.)”."
          },
          clues: [
            { say: "“Free” is <i>līber</i>.", eliminates: "free" },
            { say: "“Our” is <i>noster</i>: vester is its partner.", eliminates: "ours" }
          ],
          why: "Ask whose. <i>Noster</i> is “our”, and its partner <b>vester, vestra, vestrum</b> is “your, yours”, when “you” is more than one. For one person it is <i>tuus</i>." },
        { id: "c6-fmockb-7", type: "choice", shuffle: true,
          prompt: "Which is “a student” who is a girl, with its gender?",
          options: forms(["discipula, discipulae, f.", "discipulus, discipulī, m.", "discipula, discipulī, f.", "discipula, discipulae, m."]), answer: "discipula, discipulae, f.",
          whyNot: {
            "discipulus, discipulī, m.": "<i>Discipulus</i>, in <b>-us</b>, is a student who is a boy. A girl student is <i>discipula</i>, in -a.",
            "discipula, discipulī, f.": "<i>Discipula</i> goes like <i>puella</i>: its genitive is <i>discipulae</i>.",
            "discipula, discipulae, m.": "A girl student is feminine. Only a few words in -a, like <i>nauta</i> and <i>poēta</i>, are masculine."
          },
          clues: [
            { say: "A girl student: a word in -a, like <i>puella</i>.", eliminates: "discipulus, discipulī, m." },
            { say: "Words in -a take <b>-ae</b> in the genitive.", eliminates: "discipula, discipulī, f." }
          ],
          why: "A girl student takes the word in -a, and it goes like <i>puella</i>: genitive in <b>-ae</b>, feminine. So <b>discipula, discipulae, f.</b>" },

        /* part 3: charts and endings (six questions, 1 point each; the two charts are the verb drill's) */
        {
          id: "c6-fmockb-8",
          type: "choice",
          shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>moneō, monēre</i>, “warn”?",
          chart: {
            title: "The <b>present</b> of <i>moneō</i>",
            caption: "The present of moneō",
            tense: "pres",
            verb: "ch01-moneo",
            rows: [
              {
                p: "1s",
                who: "I",
                label: "1st person singular",
                form: "moneō"
              },
              {
                p: "2s",
                who: "you (sg.)",
                label: "2nd person singular",
                form: "monēs"
              },
              {
                p: "3s",
                who: "he / she / it",
                label: "3rd person singular",
                form: "monet"
              },
              {
                p: "1p",
                who: "we",
                label: "1st person plural",
                form: "monēmus",
                gap: true
              },
              {
                p: "2p",
                who: "you (pl.)",
                label: "2nd person plural",
                form: "monētis"
              },
              {
                p: "3p",
                who: "they",
                label: "3rd person plural",
                form: "monent"
              }
            ]
          },
          options: [
            {
              k: "pres.1p",
              label: "monēmus",
              latin: true
            },
            {
              k: "imp.sg",
              label: "monē",
              latin: true
            },
            {
              k: "imp.pl",
              label: "monēte",
              latin: true
            },
            {
              k: "inf.pres",
              label: "monēre",
              latin: true
            }
          ],
          answer: "pres.1p",
          why: "<i>monēmus</i> is the <b>1st person plural of the present</b>: the stem <i>monē-</i> plus the ending <b>-mus</b>. It means “we warn”.",
          whyNot: {
            "imp.sg": "<i>monē</i> is the imperative singular: “warn!” The empty row is “we”: <b>-mus</b>.",
            "imp.pl": "<i>monēte</i> is the imperative plural: “warn!” The empty row is “we”: <b>-mus</b>.",
            "inf.pres": "<i>monēre</i> is the infinitive: “to warn”. The empty row is “we”: <b>-mus</b>."
          },
          clues: [
            {
              say: "The empty row is the 1st person plural, “we”: its ending is <b>-mus</b>. That rules out <i>monē</i>.",
              eliminates: "imp.sg"
            },
            {
              say: "“We” means more than one person: the form is plural. That rules out <i>monēre</i>.",
              eliminates: "inf.pres"
            }
          ]
        },
        {
          id: "c6-fmockb-9",
          type: "choice",
          shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>habeō, habēre</i>, “have”?",
          chart: {
            title: "The <b>future</b> of <i>habeō</i>",
            caption: "The future of habeō",
            tense: "fut",
            verb: "ch03-habeo",
            rows: [
              {
                p: "1s",
                who: "I",
                label: "1st person singular",
                form: "habēbō",
                gap: true
              },
              {
                p: "2s",
                who: "you (sg.)",
                label: "2nd person singular",
                form: "habēbis"
              },
              {
                p: "3s",
                who: "he / she / it",
                label: "3rd person singular",
                form: "habēbit"
              },
              {
                p: "1p",
                who: "we",
                label: "1st person plural",
                form: "habēbimus"
              },
              {
                p: "2p",
                who: "you (pl.)",
                label: "2nd person plural",
                form: "habēbitis"
              },
              {
                p: "3p",
                who: "they",
                label: "3rd person plural",
                form: "habēbunt"
              }
            ]
          },
          options: [
            {
              k: "fut.1s",
              label: "habēbō",
              latin: true
            },
            {
              k: "impf.1s",
              label: "habēbam",
              latin: true
            },
            {
              k: "pres.1s",
              label: "habeō",
              latin: true
            },
            {
              k: "impf.1p",
              label: "habēbāmus",
              latin: true
            }
          ],
          answer: "fut.1s",
          why: "<i>habēbō</i> is the <b>1st person singular of the future</b>: the stem <i>habē-</i>, the sign <b>-bi-</b> and the ending <b>-ō</b>; before <b>-ō</b> the <i>i</i> of <b>-bi-</b> drops out. It means “I will have”.",
          whyNot: {
            "impf.1s": "This chart is of the future. <i>habēbam</i> is the imperfect: “I used to have”.",
            "pres.1s": "This chart is of the future. <i>habeō</i> is the present: “I have”.",
            "impf.1p": "This chart is of the future. <i>habēbāmus</i> is the imperfect: “we used to have”."
          },
          clues: [
            {
              say: "The future has the sign <b>-bi-</b> between the stem and the ending. Before <b>-ō</b> its <i>i</i> drops out: <b>-bō</b>. That rules out <i>habēbam</i>.",
              eliminates: "impf.1s"
            },
            {
              say: "The empty row is the 1st person singular, “I”: its ending is <b>-ō</b>. That rules out <i>habēbāmus</i>.",
              eliminates: "impf.1p"
            }
          ]
        },
        { id: "c6-fmockb-10", type: "choice", shuffle: true,
          prompt: "In the chart of <i>fortūna bona</i>, “good fortune”, which is the dative and ablative plural?",
          options: forms(["fortūnīs bonīs", "fortūnās bonās", "fortūnārum bonārum", "fortūnae bonae"]), answer: "fortūnīs bonīs",
          whyNot: {
            "fortūnās bonās": "<i>Fortūnās bonās</i>, in <b>-ās</b>, is the accusative plural: the direct object. The prompt asks for the dative and ablative.",
            "fortūnārum bonārum": "<i>Fortūnārum bonārum</i>, in <b>-ārum</b>, is the genitive plural, “of good fortunes”. The prompt asks for the dative and ablative.",
            "fortūnae bonae": "<i>Fortūnae bonae</i> is “of” or “to good fortune”, or the nominative plural. Dative and ablative plural end in <b>-īs</b>."
          },
          clues: [
            { say: "<b>-ārum</b> is the genitive plural: “of”.", eliminates: "fortūnārum bonārum" },
            { say: "<b>-ās</b> is the accusative plural: an object.", eliminates: "fortūnās bonās" }
          ],
          why: "Find the ending the two cases share. In the first declension the dative and ablative plural both end in <b>-īs</b>, and the describing word matches: <b>fortūnīs bonīs</b>." },
        { id: "c6-fmockb-11", type: "choice", shuffle: true,
          prompt: "Which is “of the old poet”?",
          options: forms(["poētae antīquī", "poētae antīquae", "poētī antīquī", "poētārum antīquōrum"]), answer: "poētae antīquī",
          whyNot: {
            "poētae antīquae": "<i>Poēta</i> ends in -a, but a poet here is a man, so his describing word is masculine: <i>antīquī</i>. It matches the gender, not the letters.",
            "poētī antīquī": "<i>Poētī</i> borrows the second declension’s <b>-ī</b>. <i>Poēta</i> keeps its own first declension: its genitive is <i>poētae</i>.",
            "poētārum antīquōrum": "<i>Poētārum antīquōrum</i>, in <b>-ārum</b> and <b>-ōrum</b>, is “of the old poets”: more than one. The prompt has one poet."
          },
          clues: [
            { say: "One poet: not the plural <b>-ārum</b>.", eliminates: "poētārum antīquōrum" },
            { say: "<i>Poēta</i> keeps the endings of its own declension, the first.", eliminates: "poētī antīquī" }
          ],
          why: "“Of” asks for the genitive singular. Each word keeps its own declension: <i>poēta</i> takes <b>-ae</b>, and masculine <i>antīquus</i> takes <b>-ī</b>: <b>poētae antīquī</b>." },
        { id: "c6-fmockb-12", type: "choice", shuffle: true,
          prompt: "Which is “many gifts” as a subject (the nominative plural)?",
          options: forms(["dōna multa", "dōnī multī", "dōna multae", "dōnum multum"]), answer: "dōna multa",
          whyNot: {
            "dōnī multī": "<i>Dōnum</i> is neuter, and a neuter plural subject ends in <b>-a</b>, not <b>-ī</b>.",
            "dōna multae": "<i>Dōna</i> is neuter, so its describing word is neuter too: <i>multa</i>.",
            "dōnum multum": "<i>Dōnum multum</i> is one gift, singular. “Many gifts” is more than one, and a neuter plural ends in <b>-a</b>."
          },
          clues: [
            { say: "“Many gifts” is more than one.", eliminates: "dōnum multum" },
            { say: "A neuter noun’s nominative plural ends in <b>-a</b>, never <b>-ī</b>.", eliminates: "dōnī multī" }
          ],
          why: "“Many gifts” is a plural subject. A neuter plural subject ends in <b>-a</b>, and its describing word matches it: <b>dōna multa</b>." },
        { id: "c6-fmockb-13", type: "choice", shuffle: true,
          prompt: "You greet one good friend: “Hello, good friend!” Which fills the gap? <i>Salvē, ___!</i>",
          options: forms(["bone amīce", "bonus amīcus", "bone amīcus", "bonī amīcī"]), answer: "bone amīce",
          whyNot: {
            "bonus amīcus": "That is the nominative, a subject. Greeting someone takes the vocative.",
            "bone amīcus": "<i>Bone</i> is right, but <i>amīcus</i> has a vocative of its own: <i>amīce</i>.",
            "bonī amīcī": "<i>Bonī amīcī</i> greets more than one friend. To one friend: <i>bone amīce</i>."
          },
          clues: [
            { say: "Greeting someone takes the vocative, not the nominative.", eliminates: "bonus amīcus" },
            { say: "In the vocative, <b>-us</b> becomes <b>-e</b> in both words.", eliminates: "bone amīcus" }
          ],
          why: "Greeting one person takes the vocative. Most words in <b>-us</b> end in <b>-e</b> there (not <i>meus</i> or a noun in -ius): <b>bone amīce</b>." },

        /* part 4: the future and the imperfect (four questions, 1 point each; the verb drill's) */
        {
          id: "c6-fmockb-14",
          type: "choice",
          shuffle: true,
          prompt: "One way to say <i>cēnābāmus</i> is “we were dining”. Which is another way?",
          options: [
            {
              k: "impf.1p/used",
              label: "we used to dine"
            },
            {
              k: "fut.1p/will",
              label: "we will dine"
            },
            {
              k: "pres.1p/ing",
              label: "we are dining"
            },
            {
              k: "impf.1s/used",
              label: "I used to dine"
            }
          ],
          answer: "impf.1p/used",
          why: "<i>cēnābāmus</i> is the <b>1st person plural of the imperfect</b>. The imperfect has two English versions: “we were dining, used to dine”.",
          whyNot: {
            "fut.1p/will": "“We will dine” is <i>cēnābimus</i>, the future. But <i>cēnābāmus</i> is the imperfect.",
            "pres.1p/ing": "“We are dining” is <i>cēnāmus</i>, the present. But <i>cēnābāmus</i> is the imperfect.",
            "impf.1s/used": "“I used to dine” is <i>cēnābam</i>. But <i>cēnābāmus</i> ends in <b>-mus</b>: “we”."
          },
          clues: [
            {
              say: "The imperfect has the sign <b>-bā-</b> between the stem and the ending. That rules out “we will dine”.",
              eliminates: "fut.1p/will"
            },
            {
              say: "The ending <b>-mus</b> is the 1st person plural: “we”. That rules out “I used to dine”.",
              eliminates: "impf.1s/used"
            }
          ]
        },
        {
          id: "c6-fmockb-15",
          type: "choice",
          shuffle: true,
          prompt: "What form of <i>dō, dare</i> is <i>dabimus</i>?",
          options: [
            {
              k: "fut.1p",
              label: "1st person plural, future",
              sub: "we will give",
              short: "1st pl. future"
            },
            {
              k: "impf.1p",
              label: "1st person plural, imperfect",
              sub: "we were giving",
              short: "1st pl. imperfect"
            },
            {
              k: "pres.1p",
              label: "1st person plural, present",
              sub: "we give",
              short: "1st pl. present"
            },
            {
              k: "fut.1s",
              label: "1st person singular, future",
              sub: "I will give",
              short: "1st sg. future"
            }
          ],
          answer: "fut.1p",
          why: "<i>dabimus</i> is the <b>1st person plural of the future</b>: the stem <i>da-</i>, the sign <b>-bi-</b> and the ending <b>-mus</b>. It means “we will give”. <i>dō</i> has a short <i>a</i>: <i>dare</i>, <i>damus</i>, <i>datis</i>, <i>dabam</i> and <i>dabō</i>. Only <i>dās</i> and <i>dā</i> have a long <i>ā</i>.",
          whyNot: {
            "impf.1p": "The imperfect would be <i>dabāmus</i>. But <i>dabimus</i> is the future.",
            "pres.1p": "The present would be <i>damus</i>. But <i>dabimus</i> is the future.",
            "fut.1s": "The singular would be <i>dabō</i>. But <i>dabimus</i> ends in <b>-mus</b>: “we”."
          },
          clues: [
            {
              say: "The future has the sign <b>-bi-</b> between the stem and the ending. That rules out <b>1st person plural, imperfect</b>.",
              eliminates: "impf.1p"
            },
            {
              say: "The ending <b>-mus</b> is the 1st person plural: “we”. That rules out <b>1st person singular, future</b>.",
              eliminates: "fut.1s"
            }
          ]
        },
        {
          id: "c6-fmockb-16",
          type: "choice",
          shuffle: true,
          prompt: "What form of <i>videō, vidēre</i> is <i>vidēbās</i>?",
          options: [
            {
              k: "impf.2s",
              label: "2nd person singular, imperfect",
              sub: "you (sg.) were seeing",
              short: "2nd sg. imperfect"
            },
            {
              k: "fut.2s",
              label: "2nd person singular, future",
              sub: "you (sg.) will see",
              short: "2nd sg. future"
            },
            {
              k: "pres.2s",
              label: "2nd person singular, present",
              sub: "you (sg.) see",
              short: "2nd sg. present"
            },
            {
              k: "impf.2p",
              label: "2nd person plural, imperfect",
              sub: "you (pl.) were seeing",
              short: "2nd pl. imperfect"
            }
          ],
          answer: "impf.2s",
          why: "<i>vidēbās</i> is the <b>2nd person singular of the imperfect</b>: the stem <i>vidē-</i>, the sign <b>-bā-</b> and the ending <b>-s</b>. It means “you (sg.) were seeing, used to see”.",
          whyNot: {
            "fut.2s": "The future would be <i>vidēbis</i>. But <i>vidēbās</i> is the imperfect.",
            "pres.2s": "The present would be <i>vidēs</i>. But <i>vidēbās</i> is the imperfect.",
            "impf.2p": "The plural would be <i>vidēbātis</i>. But <i>vidēbās</i> ends in <b>-s</b>: “you (sg.)”."
          },
          clues: [
            {
              say: "The imperfect has the sign <b>-bā-</b> between the stem and the ending. That rules out <b>2nd person singular, future</b>.",
              eliminates: "fut.2s"
            },
            {
              say: "The ending <b>-s</b> is the 2nd person singular: “you (sg.)”. That rules out <b>2nd person plural, imperfect</b>.",
              eliminates: "impf.2p"
            }
          ]
        },
        {
          id: "c6-fmockb-17",
          type: "choice",
          shuffle: true,
          prompt: "Which form of <i>superō, superāre</i> means “you (pl.) will overcome”?",
          options: [
            {
              k: "fut.2p",
              label: "superābitis",
              latin: true
            },
            {
              k: "impf.2p",
              label: "superābātis",
              latin: true
            },
            {
              k: "pres.2p",
              label: "superātis",
              latin: true
            },
            {
              k: "fut.2s",
              label: "superābis",
              latin: true
            }
          ],
          answer: "fut.2p",
          why: "<i>superābitis</i> is the <b>2nd person plural of the future</b>: the stem <i>superā-</i>, the sign <b>-bi-</b> and the ending <b>-tis</b>.",
          whyNot: {
            "impf.2p": "“You (pl.) will overcome” is the future. <i>superābātis</i> is the imperfect: “you (pl.) were overcoming”.",
            "pres.2p": "“You (pl.) will overcome” is the future. <i>superātis</i> is the present: “you (pl.) overcome”.",
            "fut.2s": "<i>superābis</i> is “you (sg.) will overcome”. Here “you (pl.)” ends in <b>-tis</b>."
          },
          clues: [
            {
              say: "“You (pl.) will overcome” is the future. The future has the sign <b>-bi-</b> between the stem and the ending. That rules out <i>superābātis</i>.",
              eliminates: "impf.2p"
            },
            {
              say: "The ending <b>-tis</b> is the 2nd person plural: “you (pl.)”. That rules out <i>superābis</i>.",
              eliminates: "fut.2s"
            }
          ]
        },

        /* part 5: sentences both ways (four questions, 2 points each) */
        toEn("c6-fmockb-18", [
          w("Discipulī", "nom", "discipulus", "student", "the students", "nom. pl."),
          w("bonī", "nom", "bonus", "good, kind", "good", "nom. pl.", { of: 0 }),
          w("dē", null, "dē", "about, concerning", "about", "preposition"),
          w("fāmā", "abl", "fāma", "fame, report", "the fame", "abl. sg."),
          w("patriae", "gen", "patria", "country", "of the country", "gen. sg.", { of: 3 }),
          w("cōgitābunt", "verb", "cōgitō", "think", "will think", "3rd pl. fut.", { after: "." })],
          [["the good students", [0, 1]], ["will think", 5], ["about the fame", [2, 3]], ["of the country", 4]],
          "The good students will think about the fame of the country.",
          [["the good student", [0, 1], "number", "<i>Discipulī bonī</i> ends in <b>-ī</b>, and <i>cōgitābunt</i> in <b>-nt</b>: more than one."],
           ["were thinking", 5, "tense", "<i>Cōgitābunt</i> has <b>-bu-</b>: the future, “will think”. “Were thinking” would be <i>cōgitābant</i>."],
           ["from the fame", [2, 3], "meaning", "Here <i>dē</i> is “about”: you think about something. “Down from” fits a place, as in <i>dē caelō</i>, “down from the sky”."],
           ["of the countries", 4, "gen-number", "<i>Patriae</i> here is one country. “Of the countries” would be <i>patriārum</i>."]],
          ["who-whom", "<i>Discipulī</i> do the thinking, so they come first in English. Then the verb, then what they think about: <i>dē fāmā</i>, and last <i>patriae</i>, “of the country”."],
          [{ say: "Look at the verb: <b>-bu-</b> or <b>-ba-</b>? Was it, or will it be?", eliminates: "tense" },
           { say: "Do you think “from” fame, or “about” it?", eliminates: "meaning" }],
          "<i>Cōgitābunt</i>: <b>-bu-</b> is “will”, and <b>-nt</b> is more than one, the students. <i>Dē fāmā</i> is “about the fame”, and <i>patriae</i> is “of the country”."),

        toEn("c6-fmockb-19", [
          w("Perīcula", "nom", "perīculum", "danger", "the dangers", "nom. pl."),
          w("bellī", "gen", "bellum", "war", "of war", "gen. sg.", { of: 0 }),
          w("multōs", "acc", "multus", "much, many", "many", "acc. pl.", { of: 3 }),
          w("puerōs", "acc", "puer", "boy", "boys", "acc. pl."),
          w("terrēbant", "verb", "terreō", "frighten", "used to frighten", "3rd pl. impf.", { after: "." })],
          [["the dangers", 0], ["of war", 1], ["used to frighten", 4], ["many boys", [2, 3]]],
          "The dangers of war used to frighten many boys.",
          [["the danger", 0, "neuter", "<i>Perīcula</i> ends in <b>-a</b>: a neuter plural, “the dangers”. One danger would be <i>perīculum</i>."],
           ["will frighten", 4, "tense", "<i>Terrēbant</i> has <b>-bā-</b>: the past, “used to frighten”. “Will frighten” would be <i>terrēbunt</i>."],
           ["of wars", 1, "gen-number", "<i>Bellī</i> is one war. “Of wars” would be <i>bellōrum</i>."]],
          ["who-whom", "<i>Perīcula</i> do the frightening, so they come first, with <i>bellī</i>, “of war”. <i>Multōs puerōs</i>, with <b>-ōs</b>, are the ones frightened."],
          [{ say: "<i>Perīcula</i> ends in <b>-a</b>, and the verb in <b>-nt</b>. One danger, or more?", eliminates: "neuter" },
           { say: "Look at the verb: <b>-bā-</b> or <b>-bu-</b>? Was it, or will it be?", eliminates: "tense" }],
          "<i>Perīcula</i> is a neuter plural subject, so its verb ends in <b>-nt</b>: <i>terrēbant</i>, “used to frighten”. <i>Multōs puerōs</i> is the object."),

        toLa("c6-fmockb-20", "We will praise the wisdom of the teacher.", [
          w("Sapientiam", "acc", "sapientia", "wisdom", "the wisdom", "acc. sg."),
          w("magistrī", "gen", "magister", "teacher", "of the teacher", "gen. sg.", { of: 0 }),
          w("laudābimus", "verb", "laudō", "praise", "we will praise", "1st pl. fut.", { after: "." })],
          [["sapientia", 0, "nom. sg.", "who-whom", "The wisdom is what we praise: an object takes <i>sapientiam</i>. <i>Sapientia</i> would be a subject."],
           ["magistrō", 1, "dat. sg.", "of-whom", "<i>Magistrō</i> is “to the teacher”. “Of the teacher” is the genitive: <i>magistrī</i>."],
           ["laudābāmus", 2, "1st pl. impf.", "tense", "<i>Laudābāmus</i> has <b>-bā-</b>: “we used to praise”. “We will praise” takes <b>-bi-</b>: <i>laudābimus</i>."],
           ["laudābitis", 2, "2nd pl. fut.", "person", "<i>Laudābitis</i> is “you all will praise”. “We” takes <b>-mus</b>: <i>laudābimus</i>."]],
          ["describes", "<i>Magistrī</i> belongs to <i>sapientiam</i>: keep the two side by side."],
          "Romans usually put the verb last, and the genitive right after its noun: <i>sapientiam magistrī</i>.",
          [{ say: "“We will”: which ending says “we”?", eliminates: "person" },
           { say: "We do the praising. Is the wisdom the subject, or the object?", eliminates: "who-whom" }],
          "“We will praise”: <b>-bi-</b> and <b>-mus</b>, <i>laudābimus</i>. The wisdom is the object, <i>sapientiam</i>, and “of the teacher” is the genitive, <i>magistrī</i>."),

        toLa("c6-fmockb-21", "The good sailors used to save the girls.", [
          w("Nautae", "nom", "nauta", "sailor", "the sailors", "nom. pl."),
          w("bonī", "nom", "bonus", "good, kind", "good", "nom. pl.", { of: 0 }),
          w("puellās", "acc", "puella", "girl", "the girls", "acc. pl."),
          w("servābant", "verb", "servō", "save, keep", "used to save", "3rd pl. impf.", { after: "." })],
          [["bonae", 1, "nom. pl.", "describes", "<i>Nauta</i> ends in -a, but sailors are men: the describing word takes the masculine, <i>bonī</i>."],
           ["puellae", 2, "nom. pl.", "who-whom", "The girls are the ones saved: an object takes <i>puellās</i>. <i>Puellae</i> would be a subject."],
           ["servābunt", 3, "3rd pl. fut.", "tense", "<i>Servābunt</i> has <b>-bu-</b>: “will save”. “Used to save” takes <b>-bā-</b>: <i>servābant</i>."],
           ["servābat", 3, "3rd sg. impf.", "number", "Sailors are more than one: the verb takes <b>-nt</b>, <i>servābant</i>."]],
          ["describes", "<i>Bonī</i> belongs to <i>Nautae</i>: keep the two side by side."],
          "Romans usually put the verb last.",
          [{ say: "Sailors are men. Which gender does their describing word take?", eliminates: "describes" },
           { say: "“Used to”: <b>-bā-</b> or <b>-bu-</b>?", eliminates: "tense" }],
          "“The good sailors” are the subject: <i>Nautae bonī</i>, masculine though <i>nauta</i> ends in -a. The girls are the object, <i>puellās</i>, and “used to save” is <b>-bā-</b> with <b>-nt</b>: <i>servābant</i>.")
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
