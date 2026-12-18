/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 12 (7th grade, Latin IB), add-on "12l" (2.15).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["12l"] and has no other effect. The game loads it with the
 * files of chapter 12 (chapter 12's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files and after "Say It in English".
 *
 * Strings named say / why / usual and the clue texts may contain the inline tags <b>, <i> and <u> only.
 * Everything else is plain text: the file title and blurb, recap items, the method, the English (translation),
 * the tiles, a word's g, en and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate" and to "la": the child reads the English (translation) and builds the
 * Latin from word tiles.
 *   words        the right Latin, word by word, in the usual order (each word is one tile)
 *   case         a phrase only: the case its English asks (nom, gen, dat, acc, abl)
 *   decoys       wrong tiles { t, w, f, k, say, lemma? }: a real form of the word w stands for (or of
 *                lemma), the form f, the slip k (number, person, whose, to-whom, meaning, preposition,
 *                tense), say what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        why Romans would usually say it as the words stand, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word has of, the index of its noun in words. The English says the perfect
 * "has come" or "came", the pluperfect "had seen", the future perfect "will have sent"; the imperfect "were
 * learning".
 *
 * CD_MORE["12l"] = {
 *   chapter: 12, grade: 7,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c12-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *              tiles; the perfect on a stem to learn (vēnit, dūxit, āmīsistī, audīvērunt, didicērunt,
 *              fuit), the pluperfect (vīderat), the future perfect (mīserit), the imperfect beside the
 *              perfect (discēbant, didicērunt); pater, patris and māter, mātrī; Caesar, medicus,
 *              adulēscēns; prō with the ablative (prō puerīs); diū and nūper.
 *   ]
 * }
 *
 * Words: chapters 1 to 12 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Every tile, right or decoy, is a real form of its word.
 */
(function (root) {
  "use strict";

  var LA_PROMPT = "Say it in Latin. Tap the words in order.";

  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, the English, its case (a phrase) or null, words, decoys [[t, w, f, k, say, lemma?]],
      order [k, say] or null, usual, clues, why */
  function q(n, english, cs, words, decoys, order, usual, clues, why) {
    var o = { id: "c12-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
      translation: english };
    if (cs) { o["case"] = cs; }
    o.words = words;
    o.decoys = decoys.map(function (x) {
      var d = { t: x[0], w: x[1], f: x[2], k: x[3], say: x[4] };
      if (x[5]) { d.lemma = x[5]; }
      return d;
    });
    if (order) { o.order = { k: order[0], say: order[1] }; }
    if (usual) { o.usual = usual; }
    o.clues = clues;
    o.why = why;
    return o;
  }

  var QUESTIONS = [
    q(1, "father’s book", "nom", [
      w("liber", "nom", "liber", "book", "book", "nom. sg."),
      w("patris", "gen", "pater", "father", "father’s", "gen. sg.", { of: 0 })],
      [["patrem", 1, "acc. sg.", "whose", "<i>Patrem</i> is “father” as an object: I see my father. “Father’s” says whose: <i>patris</i>."],
       ["librī", 0, "nom. pl.", "number", "<i>Librī</i> is “books”, more than one. One book: <i>liber</i>."]],
      null,
      "Romans usually put the genitive after its noun: <i>liber patris</i>.",
      [{ say: "A phrase with nothing else to say is nominative. Which case says whose?", eliminates: "whose" },
       { say: "One book, or more than one?" }],
      "“Father’s” is the genitive: <i>pater</i>, <i>patris</i>, with the stem <b>patr-</b>. <i>Liber</i> stays nominative."),

    q(2, "to my mother", "dat", [
      w("mātrī", "dat", "māter", "mother", "to mother", "dat. sg."),
      w("meae", "dat", "meus", "my", "my", "dat. sg.", { of: 0 })],
      [["mātrem", 0, "acc. sg.", "to-whom", "<i>Mātrem</i> is the object form: I call my mother. “To my mother” is the dative: <i>mātrī</i>."],
       ["meō", 1, "dat. sg.", "gender", "<i>Meō</i> is masculine. A mother is feminine: <i>meae</i>."]],
      null,
      "Romans usually put <i>meus</i> after its noun: <i>mātrī meae</i>.",
      [{ say: "“To my mother” asks the dative. What is the dative of <i>māter</i>?", eliminates: "to-whom" },
       { say: "Is a mother masculine or feminine? Which form of <i>meus</i>?" }],
      "“To” is the dative: <i>mātrī</i>, from the stem <b>mātr-</b>. <i>Meae</i> is the feminine dative, like <i>māter</i>."),

    q(3, "for the boys", "abl", [
      w("prō", null, "prō", "for", "for", "preposition"),
      w("puerīs", "abl", "puer", "boy", "the boys", "abl. pl.")],
      [["puerōs", 1, "acc. pl.", "preposition", "<i>Puerōs</i> is the accusative, the object form. <i>Prō</i> takes the ablative: <i>prō puerīs</i>."],
       ["puerō", 1, "abl. sg.", "number", "<i>Puerō</i> is one boy. “The boys” is more than one: <i>puerīs</i>."]],
      ["preposition", "<i>Prō</i> stands right before <i>puerīs</i>."],
      null,
      [{ say: "After <i>prō</i>: which case?", eliminates: "preposition" },
       { say: "One boy, or more than one?" }],
      "<i>Prō</i>, “for, on behalf of”, takes the ablative: <i>prō puerīs</i>, with <b>-īs</b>."),

    q(4, "My father has come.", null, [
      w("Pater", "nom", "pater", "father", "father", "nom. sg."),
      w("meus", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
      w("vēnit", "verb", "veniō", "come", "has come", "3rd sg. perf.", { after: "." })],
      [["venit", 2, "3rd sg. pres.", "tense", "<i>Venit</i>, with a short e, is “comes”. The perfect has a long ē: <i>vēnit</i>, “has come”."],
       ["vēnērunt", 2, "3rd pl. perf.", "number", "<i>Vēnērunt</i> is “they have come”. My father is one: <i>vēnit</i>."]],
      ["describes", "<i>Meus</i> stays by <i>pater</i>: keep the two side by side."],
      "Romans usually put <i>meus</i> after its noun and the verb last: <i>pater meus vēnit</i>.",
      [{ say: "Look at the verb: “has come”. Which stem, <b>ven-</b> or <b>vēn-</b>?", eliminates: "tense" },
       { say: "One father, or more than one?" }],
      "The perfect of <i>veniō</i> is <i>vēnī</i>: the long ē makes it “has come”, <i>vēnit</i>. <i>Venit</i> is “comes”."),

    q(5, "Caesar led the boys.", null, [
      w("Caesar", "nom", "Caesar", "Caesar", "Caesar", "nom. sg."),
      w("puerōs", "acc", "puer", "boy", "the boys", "acc. pl."),
      w("dūxit", "verb", "dūcō", "lead", "led", "3rd sg. perf.", { after: "." })],
      [["dūcit", 2, "3rd sg. pres.", "tense", "<i>Dūcit</i> is “leads”, now. “Led” is the perfect: <i>dūxit</i>."],
       ["dīxit", 2, "3rd sg. perf.", "meaning", "<i>Dīxit</i> is “said”, from <i>dīcō</i>. “Led” is from <i>dūcō</i>: <i>dūxit</i>.", "dīcō"],
       ["puerum", 1, "acc. sg.", "noun-number", "<i>Puerum</i> is one boy. “The boys” is <i>puerōs</i>."]],
      null,
      "Romans usually put the verb last: <i>Caesar puerōs dūxit</i>.",
      [{ say: "Look at the verb: “led”, in the past. Which form of <i>dūcō</i>?", eliminates: "tense" },
       { say: "One boy, or more than one?" }],
      "The perfect of <i>dūcō</i> is <i>dūxī</i>: c and s make x. <i>Dūxit</i>: he led."),

    q(6, "You (sg.) lost my book recently.", null, [
      w("Librum", "acc", "liber", "book", "book", "acc. sg."),
      w("meum", "acc", "meus", "my", "my", "acc. sg.", { of: 0 }),
      w("nūper", null, "nūper", "recently", "recently", "adverb"),
      w("āmīsistī", "verb", "āmittō", "lose, let go", "you (sg.) lost", "2nd sg. perf.", { after: "." })],
      [["āmīsistis", 3, "2nd pl. perf.", "number", "<i>Āmīsistis</i> is “you (pl.) lost”. One person: <i>āmīsistī</i>."],
       ["mīsistī", 3, "2nd sg. perf.", "meaning", "<i>Mīsistī</i> is “you (sg.) sent”, from <i>mittō</i>. “Lost” is <i>āmittō</i>: <i>āmīsistī</i>.", "mittō"]],
      ["describes", "<i>Meum</i> stays by <i>librum</i>: keep the two side by side."],
      "Romans usually put the object first and the verb last: <i>librum meum nūper āmīsistī</i>.",
      [{ say: "Look at the verb: “you (sg.)”, one person. Which ending?", eliminates: "number" },
       { say: "“Lost” or “sent”: which verb?" }],
      "<i>Āmittō</i> has the perfect <i>āmīsī</i>; with <b>-istī</b> it is “you (sg.) lost”. <i>Nūper</i>: recently."),

    q(7, "The young men heard the song.", null, [
      w("Adulēscentēs", "nom", "adulēscēns", "young man or woman", "the young men", "nom. pl."),
      w("carmen", "acc", "carmen", "song, poem", "the song", "acc. sg."),
      w("audīvērunt", "verb", "audiō", "hear, listen to", "(they) heard", "3rd pl. perf.", { after: "." })],
      [["audīverant", 2, "3rd pl. plup.", "tense", "<i>Audīverant</i> is “they had heard”, further back. “Heard” is <i>audīvērunt</i>."],
       ["audīvit", 2, "3rd sg. perf.", "number", "<i>Audīvit</i> is “he heard”. The young men are more than one: <i>audīvērunt</i>."]],
      null,
      "Romans usually put the verb last: <i>adulēscentēs carmen audīvērunt</i>.",
      [{ say: "Look at the verb: more than one young man. Which ending?", eliminates: "number" },
       { say: "“Heard” or “had heard”?" }],
      "<i>Audiō</i> has the perfect <i>audīvī</i>; with <b>-ērunt</b> it is <i>audīvērunt</i>, “they heard”."),

    q(8, "The queen will have sent a gift.", null, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("dōnum", "acc", "dōnum", "gift, present", "a gift", "acc. sg."),
      w("mīserit", "verb", "mittō", "send", "will have sent", "3rd sg. fut. perf.", { after: "." })],
      [["mīserat", 2, "3rd sg. plup.", "tense", "<i>Mīserat</i> is “had sent”, in the past. “Will have sent” is <i>mīserit</i>."],
       ["mittet", 2, "3rd sg. fut.", "tense", "<i>Mittet</i> is “will send”. “Will have sent” is the future perfect: <i>mīserit</i>."],
       ["mīserint", 2, "3rd pl. fut. perf.", "number", "<i>Mīserint</i> is “they will have sent”. The queen is one: <i>mīserit</i>."]],
      null,
      "Romans usually put the verb last: <i>rēgīna dōnum mīserit</i>.",
      [{ say: "Look at the verb: “will have sent”. Which tense is it?", eliminates: "tense" },
       { say: "The queen is one. Which ending?" }],
      "<i>Mittō</i> has the perfect <i>mīsī</i>; with <b>-erit</b> it is <i>mīserit</i>, “she will have sent”."),

    q(9, "The students learned new words.", null, [
      w("Discipulī", "nom", "discipulus", "student, pupil", "the students", "nom. pl."),
      w("verba", "acc", "verbum", "word", "words", "acc. pl."),
      w("nova", "acc", "novus", "new", "new", "acc. pl.", { of: 1 }),
      w("didicērunt", "verb", "discō", "learn", "(they) learned", "3rd pl. perf.", { after: "." })],
      [["discēbant", 3, "3rd pl. impf.", "tense", "<i>Discēbant</i> is “they were learning”. “Learned” is the perfect: <i>didicērunt</i>."],
       ["docuērunt", 3, "3rd pl. perf.", "meaning", "<i>Docuērunt</i> is “they taught”, from <i>doceō</i>. “Learned” is from <i>discō</i>: <i>didicērunt</i>.", "doceō"],
       ["novōs", 2, "acc. pl.", "gender", "<i>Novōs</i> is masculine. <i>Verbum</i> is neuter: <i>nova</i>."]],
      ["describes", "<i>Nova</i> stays by <i>verba</i>: keep the two side by side."],
      "Romans usually put the describing word after its noun and the verb last: <i>discipulī verba nova didicērunt</i>.",
      [{ say: "Look at the verb: “learned”, done and over. Which tense?", eliminates: "tense" },
       { say: "Is <i>verbum</i> masculine or neuter? And “learn” or “teach”?" }],
      "<i>Discō</i> has the perfect <i>didicī</i>: a stem to learn by heart. <i>Didicērunt</i>: they learned."),

    q(10, "The students were learning new words.", null, [
      w("Discipulī", "nom", "discipulus", "student, pupil", "the students", "nom. pl."),
      w("verba", "acc", "verbum", "word", "words", "acc. pl."),
      w("nova", "acc", "novus", "new", "new", "acc. pl.", { of: 1 }),
      w("discēbant", "verb", "discō", "learn", "(they) were learning", "3rd pl. impf.", { after: "." })],
      [["didicērunt", 3, "3rd pl. perf.", "tense", "<i>Didicērunt</i> is “they learned”, done and over. “Were learning” is the imperfect: <i>discēbant</i>."],
       ["discēbat", 3, "3rd sg. impf.", "number", "<i>Discēbat</i> is “he was learning”. The students are more than one: <i>discēbant</i>."],
       ["novās", 2, "acc. pl.", "gender", "<i>Novās</i> is feminine. <i>Verbum</i> is neuter: <i>nova</i>."]],
      ["describes", "<i>Nova</i> stays by <i>verba</i>: keep the two side by side."],
      "Romans usually put the describing word after its noun and the verb last: <i>discipulī verba nova discēbant</i>.",
      [{ say: "Look at the verb: “were learning”, still going on. Which tense?", eliminates: "tense" },
       { say: "Is <i>verbum</i> masculine, feminine or neuter?" }],
      "“Were learning” is the imperfect: <b>-bā-</b>, <i>discēbant</i>. The perfect <i>didicērunt</i> would be “they learned”."),

    q(11, "My mother had seen Asia.", null, [
      w("Māter", "nom", "māter", "mother", "mother", "nom. sg."),
      w("mea", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
      w("Asiam", "acc", "Asia", "Asia", "Asia", "acc. sg."),
      w("vīderat", "verb", "videō", "see", "had seen", "3rd sg. plup.", { after: "." })],
      [["vīdit", 3, "3rd sg. perf.", "tense", "<i>Vīdit</i> is “she saw”. “Had seen” is the pluperfect: <i>vīderat</i>."],
       ["vīderit", 3, "3rd sg. fut. perf.", "tense", "<i>Vīderit</i> is “she will have seen”. “Had seen” is <i>vīderat</i>."],
       ["vīderant", 3, "3rd pl. plup.", "number", "<i>Vīderant</i> is “they had seen”. My mother is one: <i>vīderat</i>."]],
      ["describes", "<i>Mea</i> stays by <i>māter</i>: keep the two side by side."],
      "Romans usually put <i>mea</i> after its noun and the verb last: <i>māter mea Asiam vīderat</i>.",
      [{ say: "Look at the verb: “had seen”. <b>-erat</b> or <b>-erit</b>?", eliminates: "tense" },
       { say: "One mother, or more than one?" }],
      "<i>Videō</i> has the perfect <i>vīdī</i>; with <b>-erat</b> it is <i>vīderat</i>, “she had seen”. <b>-erit</b> would be “will have seen”."),

    q(12, "The doctor has been there for a long time.", null, [
      w("Medicus", "nom", "medicus", "doctor, physician", "the doctor", "nom. sg."),
      w("diū", null, "diū", "long, for a long time", "for a long time", "adverb"),
      w("ibi", null, "ibi", "there", "there", "adverb"),
      w("fuit", "verb", "sum", "be", "has been", "3rd sg. perf.", { after: "." })],
      [["fuērunt", 3, "3rd pl. perf.", "number", "<i>Fuērunt</i> is “they have been”. The doctor is one: <i>fuit</i>."],
       ["fuistī", 3, "2nd sg. perf.", "person", "<i>Fuistī</i> is “you (sg.) have been”. The doctor is “he”: <i>fuit</i>."]],
      null,
      "Romans usually put the verb last: <i>medicus diū ibi fuit</i>.",
      [{ say: "Look at the verb: the doctor, one person. Which ending?", eliminates: "number" },
       { say: "“He has been” or “you (sg.) have been”?" }],
      "<i>Sum</i> has the perfect <i>fuī</i>: <i>fuit</i>, “has been”. <i>Diū</i>: for a long time.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["12l"] = {
    chapter: 12, grade: 7,
    method: [
      { title: "Find the doer", text: "Who does it, and how many? On the third part’s stem the perfect takes -ī, -istī, -it, -imus, -istis, -ērunt." },
      { title: "Give each its job", text: "“Father’s” is patris, “to my mother” mātrī meae. prō, “for”, takes the ablative: prō puerīs." },
      { title: "Match the endings", text: "“Has come” is vēnit, long ē; “had seen” vīderat; “will have sent” mīserit; “were learning” discēbant." }
    ],
    files: [{
      id: "c12-lat", n: 10, title: "Say It in Latin",
      blurb: "Read the English, like your quiz, and build the Latin: came, had seen.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: find who does it, give each word the ending of its job, then check that the words match." },
        { mood: "think", say: "“Has come” or “came” is the perfect: <i>vēnit</i>, with a long ē. “Had seen” is <i>vīderat</i>; “will have sent” is <i>mīserit</i>." },
        { mood: "think", say: "Learn each stem with its verb: <i>dūcō</i>, <i>dūxī</i>; <i>discō</i>, <i>didicī</i>; <i>sum</i>, <i>fuī</i>." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "vēnit has come; vīderat had seen; mīserit will have sent." },
        { k: "gen", text: "patris father’s, mātris mother’s: the stem patr-, mātr-." },
        { k: "abl", text: "prō puerīs for the boys: prō takes the ablative." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
